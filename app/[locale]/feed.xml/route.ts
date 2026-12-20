import { LOCALES, asLocale, localePath } from '@/lib/i18n/config';
import { artName, getNotizen, ohneCode } from '@/lib/notizen';
import type { NotizText } from '@/lib/notizen/typ';
import { getAbout } from '@/lib/projects';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Inline-Code aus Backticks, danach escaped; dieselbe Regel wie auf der Seite. */
function mitCode(s: string): string {
  return s
    .split('`')
    .map((t, i) => (i % 2 === 1 ? `<code>${esc(t)}</code>` : esc(t)))
    .join('');
}

function html(n: NotizText): string {
  return n.bloecke
    .map((b) => {
      if (b.typ === 'titel') return `<h2>${esc(b.text)}</h2>`;
      if (b.typ === 'absatz') return `<p>${mitCode(b.text)}</p>`;
      if (b.typ === 'liste') return `<ul>${b.punkte.map((p) => `<li>${mitCode(p)}</li>`).join('')}</ul>`;
      return `<pre><code>${esc(b.code)}</code></pre>`;
    })
    .join('\n');
}

function rfc822(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toUTCString();
}

const KANAL = {
  de: {
    titel: 'Sami Djouhri, Notizen',
    beschreibung: 'Datierte Notizen aus dem Betrieb eigener Infrastruktur: Fallen, Entscheidungen, Nachberichte.',
    sprache: 'de-DE',
  },
  en: {
    titel: 'Sami Djouhri, notes',
    beschreibung: 'Dated notes from running my own infrastructure: pitfalls, decisions, postmortems.',
    sprache: 'en',
  },
} as const;

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);
  const k = KANAL[locale];
  const notizen = getNotizen(locale);
  const selbst = `${SITE_URL}/${locale}/feed.xml`;
  const autor = getAbout(locale).name;

  const items = notizen
    .map((n) => {
      const link = `${SITE_URL}${localePath(locale, `/notizen/${n.slug}`)}`;
      return `
    <item>
      <title>${esc(n.titel)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${rfc822(n.datum)}</pubDate>
      <dc:creator>${esc(autor)}</dc:creator>
      <category>${esc(artName(n.art, locale))}</category>${n.schlagworte.map((s) => `\n      <category>${esc(s)}</category>`).join('')}
      <description>${esc(ohneCode(n.kurz))}</description>
      <content:encoded><![CDATA[${html(n).replaceAll(']]>', ']]]]><![CDATA[>')}]]></content:encoded>
    </item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(k.titel)}</title>
    <link>${SITE_URL}${localePath(locale, '/notizen')}</link>
    <atom:link href="${selbst}" rel="self" type="application/rss+xml"/>
    <description>${esc(k.beschreibung)}</description>
    <language>${k.sprache}</language>${notizen[0] ? `\n    <lastBuildDate>${rfc822(notizen[0].datum)}</lastBuildDate>` : ''}${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
