import Link from '@/app/components/SeitenLink';

import { getAbout } from '@/lib/about';
import { GITHUB_PFAD } from './GithubMarke';
import { CV_OEFFENTLICH, PORTFOLIO_REPO_URL, SOCIAL_LINKS } from '@/lib/site';
import { cvPdfPfad } from '@/lib/cv-dateien';
import { localePath, type Locale } from '@/lib/i18n/config';
import { t } from '@/lib/i18n/dict';
import { Prompt } from './Terminal';

function buildLabel(): string | null {
  const raw = process.env.BUILD_TIME;
  if (!raw) return null;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

type FooterLink = { href: string; label: string; external?: boolean };

/**
 * Marken-Glyph für einen sozialen Link. Bewusst inline-SVG (kein Icon-Paket,
 * kein Bundle-Zuwachs), `currentColor` erbt die Footer-/Hover-Farbe. Neue
 * Plattform = einen Pfad ergänzen; unbekanntes Label rendert kein Icon (nur
 * Text-Fallback), also nie kaputt. Ready, sobald in lib/site.ts eine echte URL
 * steht (z. B. LinkedIn).
 */
const SOCIAL_ICON_PATHS: Record<string, string> = {
  linkedin:
    'M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.83v2.19h.05c.53-1 1.84-2.19 3.79-2.19 4.05 0 4.8 2.67 4.8 6.14V24h-4v-6.86c0-1.63-.03-3.73-2.27-3.73-2.27 0-2.62 1.78-2.62 3.61V24h-4V8z',
  github: GITHUB_PFAD,
  // Schild = Security/CTF-Praxis (TryHackMe). Bewusst generisch-erkennbar, kein
  // Marken-Logo-Nachbau; passt zum Terminal/Security-Look der Seite.
  tryhackme:
    'M12 1 3 4.8v6.05c0 5.02 3.84 9.7 9 11.15 5.16-1.45 9-6.13 9-11.15V4.8L12 1zm-1.1 14.5-3.6-3.6 1.4-1.4 2.2 2.2 4.6-4.6 1.4 1.4-6 6z',
};

function SocialIcon({ label, size = 13 }: { label: string; size?: number }) {
  const path = SOCIAL_ICON_PATHS[label.toLowerCase()];
  if (!path) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden focusable="false">
      <path d={path} />
    </svg>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const about = getAbout(locale);
  const year = new Date().getFullYear();
  const build = buildLabel();

  const navigation: FooterLink[] = [
    { href: localePath(locale, '/projekte'), label: t(locale, 'nav.projekte') },
    { href: localePath(locale, '/notizen'), label: t(locale, 'nav.notizen') },
    { href: localePath(locale, '/toolbox'), label: t(locale, 'nav.toolbox') },
  ];
  const resources: FooterLink[] = [
    ...(CV_OEFFENTLICH
      ? [
          { href: localePath(locale, '/cv'), label: t(locale, 'nav.cv') },
          {
            href: cvPdfPfad(locale),
            label: `${t(locale, 'nav.cv')} (PDF)`,
            external: true,
          },
        ]
      : []),
    { href: `/${locale}/feed.xml`, label: 'RSS', external: true },
    { href: '/.well-known/security.txt', label: 'security.txt', external: true },
    // Die Seite selbst ist offen: derselbe Beweis-Anspruch wie bei den Projekten.
    { href: PORTFOLIO_REPO_URL, label: t(locale, 'footer.quelltext'), external: true },
  ];
  const legal: FooterLink[] = [
    { href: localePath(locale, '/impressum'), label: t(locale, 'footer.impressum') },
    { href: localePath(locale, '/datenschutz'), label: t(locale, 'footer.datenschutz') },
  ];

  return (
    <footer role="contentinfo" className="mx-auto max-w-6xl px-6 pb-12 pt-16 sm:px-8 no-print">
      <div className="rule" />

      {/* Am Handy stehen die drei Linkspalten nebeneinander unter dem Namen,
          statt sieben Blöcke untereinander. Ab `md` gilt das 12er-Raster. */}
      <div className="mt-12 grid grid-cols-3 gap-x-4 gap-y-10 md:grid-cols-12 md:gap-x-10">
        <div className="col-span-3 md:col-span-5">
          <Prompt path="~" command="whoami" className="text-xs" />
          <p className="mt-3 font-display text-2xl leading-tight">{about.name}.</p>
          <p className="mt-2 max-w-xs text-sm text-muted">{about.role}</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-dim">
            {about.location} · {year}
            {build ? (
              <>
                {' '}
                {/* Das Datum bricht sonst am Bindestrich um. */}
                <span className="whitespace-nowrap">· {t(locale, 'footer.build')} {build}</span>
              </>
            ) : null}
          </p>
        </div>

        <FooterCol heading={t(locale, 'footer.navigation')} links={navigation} className="md:col-span-3" />
        <FooterCol heading={t(locale, 'footer.resources')} links={resources} className="md:col-span-2" />
        <FooterCol heading={t(locale, 'footer.legal')} links={legal} className="md:col-span-2" />
      </div>

      {/* Profile als gerahmte Pills (Icon + Label) statt flacher Text-Zeile, 
          klare Klick-Ziele, konsistent mit dem Panel/Terminal-Look. Aktive Links
          heben bei Hover auf Amber; „pending“-Profile bleiben dezent ausgegraut
          und nicht klickbar (kein toter Link auf der Bewerbungsseite). */}
      <div className="mt-12 flex flex-col gap-6 border-t border-border/60 pt-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-3">
          <p className="label">{t(locale, 'footer.elsewhere')}</p>
          <div className="flex flex-wrap items-center gap-2.5">
            {SOCIAL_LINKS.map((s) =>
              s.href ? (
                <a
                  key={s.label}
                  href={s.href}
                  rel="me noopener"
                  target="_blank"
                  aria-label={`${s.label} (${locale === 'en' ? 'opens in a new tab' : 'öffnet in neuem Tab'})`}
                  className="group inline-flex h-9 items-center gap-2 rounded-md border border-border bg-surface/40 px-3 font-mono text-xs text-muted transition-all hover:-translate-y-px hover:border-accent/60 hover:bg-surface-2 hover:text-accent"
                >
                  <SocialIcon label={s.label} size={15} />
                  <span>{s.label}</span>
                  <span aria-hidden className="text-muted-dim transition-colors group-hover:text-accent">↗</span>
                </a>
              ) : (
                <span
                  key={s.label}
                  aria-disabled="true"
                  title={locale === 'en' ? 'link coming soon' : 'Link folgt'}
                  className="inline-flex h-9 cursor-default items-center gap-2 rounded-md border border-border/50 px-3 font-mono text-xs text-muted-dim/70"
                >
                  <span className="opacity-60"><SocialIcon label={s.label} size={15} /></span>
                  <span>{s.label}</span>
                </span>
              ),
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <a
            href={`mailto:${about.contact.email}`}
            className="py-1 font-mono text-sm text-muted link-underline hover:text-accent"
          >
            {/* py-1: am Handy war der Link 20 px hoch, Tippziel ab 24 px wie im übrigen Footer. */}
            {about.contact.email}
          </a>
          <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-dim">
            {t(locale, 'footer.tagline')}
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  heading,
  links,
  className,
}: {
  heading: string;
  links: FooterLink[];
  className?: string;
}) {
  return (
    <nav aria-label={heading} className={className}>
      <p className="label">{heading}</p>
      <ul className="mt-4 space-y-1 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            {/* Absolute Ziele verlassen die Seite und bekommen deshalb ein echtes
                <a> mit rel/target statt des Router-Links. Interne Dateien
                (`external: true`, etwa security.txt oder das PDF des Lebenslaufs)
                bekommen ein schlichtes <a> ohne target: als Link holte der Router
                sie seit dem statischen Export auf jeder Seite als RSC-Route vor
                (`/.well-known/security.txt/__next._tree.txt`), und jede dieser
                Vorabfragen endete in einer 404 (im Browser gemessen 2026-11-21). */}
            {/^https?:\/\//.test(link.href) ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener"
                className="link-underline inline-block bg-origin-content py-1 text-text/85 hover:text-accent"
              >
                {link.label}
                <span aria-hidden className="ml-1 text-muted-dim">
                  ↗
                </span>
              </a>
            ) : link.external ? (
              <a href={link.href} className="link-underline inline-block bg-origin-content py-1 text-text/85 hover:text-accent">
                {link.label}
              </a>
            ) : (
              <Link href={link.href} className="link-underline inline-block bg-origin-content py-1 text-text/85 hover:text-accent">
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
