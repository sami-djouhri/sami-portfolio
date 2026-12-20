import { NextResponse, type NextRequest } from 'next/server';

import { ADMIN_COOKIE, safeEqual, sessionSecret, verifySession } from '@/lib/admin-session';
import {
  EN_SLUGS,
  EN_SLUGS_REVERSE,
  GERMAN_COUNTRIES,
  LOCALE_COOKIE,
  isLocale,
  type Locale,
} from '@/lib/i18n/config';
import { DURCHLASS_COOKIE, DURCHLASS_PARAM, istWartung } from '@/lib/modus';
import { wartungsSeite } from '@/lib/wartung';

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 Jahr

const SLUG_REWRITE_MARKER = 'x-slug-rewritten';

/** Kommt der Request über Cloudflare (öffentlich)? Spiegelt lib/lan.ts. */
function isPublicRequest(req: NextRequest): boolean {
  const h = req.headers;
  return (
    Boolean(h.get('cf-connecting-ip')) ||
    Boolean(h.get('cf-ray')) ||
    (h.get('cdn-loop') || '').toLowerCase().includes('cloudflare') ||
    Boolean(h.get('cf-worker'))
  );
}

async function adminGate(req: NextRequest): Promise<NextResponse | null> {
  // Öffentlich (Cloudflare) → nicht umleiten; die Seite selbst liefert 404.
  if (isPublicRequest(req)) return null;

  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return null; // Gate deaktiviert (kein Passwort gesetzt)

  const { pathname } = req.nextUrl;
  if (pathname === '/admin/login') return null; // Login-Seite selbst ist frei erreichbar

  const ok = await verifySession(sessionSecret()!, req.cookies.get(ADMIN_COOKIE)?.value);
  if (ok) return null;

  // Nicht angemeldet → auf die Login-Seite mit Rücksprung-Ziel.
  const url = req.nextUrl.clone();
  url.pathname = '/admin/login';
  url.search = `?next=${encodeURIComponent(pathname)}`;
  return NextResponse.redirect(url);
}

function wartungsGate(req: NextRequest): NextResponse | null {
  if (!isPublicRequest(req)) return null;

  const schluessel = process.env.WARTUNG_SCHLUESSEL;

  const gereicht = req.nextUrl.searchParams.get(DURCHLASS_PARAM);
  if (schluessel && gereicht && safeEqual(gereicht, schluessel)) {
    const url = req.nextUrl.clone();
    url.searchParams.delete(DURCHLASS_PARAM);
    const res = NextResponse.redirect(url);
    res.cookies.set(DURCHLASS_COOKIE, schluessel, {
      path: '/',
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      maxAge: 12 * 60 * 60,
    });
    return res;
  }

  const cookie = req.cookies.get(DURCHLASS_COOKIE)?.value;
  if (schluessel && cookie && safeEqual(cookie, schluessel)) return null;

  const seg = req.nextUrl.pathname.split('/')[1];
  const sprache = isLocale(seg) ? seg : detectLocale(req);

  return new NextResponse(wartungsSeite(sprache), {
    status: 503,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      // Eine halbe Stunde ist die Größenordnung eines Deploys mit Nachsehen.
      'retry-after': '1800',
      // Damit Cloudflare die geschlossene Seite nicht über das Ende der
      // Wartung hinaus ausliefert.
      'cache-control': 'no-store',
    },
  });
}

/** Grobe Accept-Language-Prüfung: bevorzugt der Browser Deutsch? */
function prefersGerman(header: string | null): boolean {
  if (!header) return false;
  // Erste (höchstgewichtete) Sprach-Tags reichen für die Grobwahl.
  const primary = header.split(',')[0]?.trim().toLowerCase() ?? '';
  return primary.startsWith('de');
}

/**
 * Sprachwahl: Cookie (manuelle Wahl) gewinnt. Sonst führt das Land (Cloudflare
 * CF-IPCountry), die Browser-Sprache verfeinert Randfälle. Ohne Land-Signal
 * entscheidet die Browser-Sprache.
 */
function detectLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(cookie)) return cookie;

  const country = (req.headers.get('cf-ipcountry') || '').toUpperCase();
  const germanBrowser = prefersGerman(req.headers.get('accept-language'));

  if (country) {
    if (GERMAN_COUNTRIES.has(country)) return 'de';
    // Land nicht deutschsprachig → Englisch, außer der Browser will klar Deutsch.
    return germanBrowser ? 'de' : 'en';
  }
  // Kein Land-Signal (z.B. lokal/ohne Cloudflare): Browser-Sprache entscheidet.
  return germanBrowser ? 'de' : 'en';
}

export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return (await adminGate(req)) ?? NextResponse.next();
  }

  // Wartungsmodus (lib/modus.ts). Vor allem anderen, damit in Wartung keine
  // Weiterleitung und kein Rewrite mehr stattfindet.
  if (istWartung) {
    const zu = wartungsGate(req);
    if (zu) return zu;
  }

  const firstSeg = pathname.split('/')[1];

  // Bereits präfixiert: durchlassen, aber Cookie auf die aktive Sprache setzen,
  // damit ein manueller Wechsel „klebt“.
  if (isLocale(firstSeg)) {
    let res = NextResponse.next();

    // EN-URLs tragen englische Slugs, die physischen Routen bleiben deutsch:
    // /en/projects → intern /en/projekte (Rewrite, URL im Browser bleibt);
    // alte /en/projekte-URLs → 301 auf die neue englische URL.
    if (firstSeg === 'en' && !req.headers.get(SLUG_REWRITE_MARKER)) {
      const segs = pathname.split('/');
      const second = segs[2];
      if (second && EN_SLUGS_REVERSE[second]) {
        const url = req.nextUrl.clone();
        segs[2] = EN_SLUGS_REVERSE[second];
        url.pathname = segs.join('/');
        const headers = new Headers(req.headers);
        headers.set(SLUG_REWRITE_MARKER, '1');
        res = NextResponse.rewrite(url, { request: { headers } });
      } else if (second && EN_SLUGS[second]) {
        const url = req.nextUrl.clone();
        segs[2] = EN_SLUGS[second];
        url.pathname = segs.join('/');
        res = NextResponse.redirect(url, 301);
      }
    }

    // Cookie NUR setzen, wenn er fehlt oder abweicht. Ein `Set-Cookie` auf jeder
    // Antwort macht die Seite für geteilte Caches unbrauchbar und stand zudem im
    // Widerspruch zur Datenschutzerklärung, die genau ein Cookie ausweist.
    if (req.cookies.get(LOCALE_COOKIE)?.value !== firstSeg) {
      res.cookies.set(LOCALE_COOKIE, firstSeg, { path: '/', maxAge: COOKIE_MAX_AGE, sameSite: 'lax' });
    }
    return res;
  }

  // Unpräfixiert: Sprache erkennen und auf /{locale}{pfad} umleiten.
  const locale = detectLocale(req);
  const url = req.nextUrl.clone();
  url.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;
  url.search = search;
  const res = NextResponse.redirect(url);
  res.cookies.set(LOCALE_COOKIE, locale, { path: '/', maxAge: COOKIE_MAX_AGE, sameSite: 'lax' });
  return res;
}

export const config = {
  matcher: ['/((?!api|_next|opengraph-image|icon|apple-icon|manifest|sitemap|robots|feed|.*\\.).*)'],
};
