/**
 * Notiz, Detailseite. Kopf mit Datum, Art und Schlagworten, darunter die Blöcke
 * der Datei in ihrer Reihenfolge. Keine nummerierten Abschnitte wie bei den
 * Fallstudien: eine Notiz ist kurz und hat ihre eigene Gliederung.
 */
import type { Metadata } from 'next';
import Link from '@/app/components/SeitenLink';
import { notFound } from 'next/navigation';

import { asLocale, localeAlternates, localeOpenGraph, localePath, LOCALES } from '@/lib/i18n/config';
import { artName, datumLang, getNotiz, getNotizSlugs, ohneCode } from '@/lib/notizen';
import { getAbout } from '@/lib/projects';
import { SITE_URL } from '@/lib/site';
import { Footer } from '../../../components/Footer';
import { JsonLd } from '../../../components/JsonLd';
import { MitCode, NotizBloecke } from '../../../components/NotizText';
import { Prompt } from '../../../components/Terminal';
import { TopBar } from '../../../components/TopBar';

export function generateStaticParams() {
  const slugs = getNotizSlugs();
  return LOCALES.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

// Unbekannte Slugs gibt es im Export nicht; ohne diese Zeile versuchte Next sie zur Laufzeit.
export const dynamicParams = false;

export async function generateMetadata(props: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const locale = asLocale(params.locale);
  const n = getNotiz(params.slug, locale);
  if (!n) return { title: 'Not found', robots: { index: false, follow: false } };
  return {
    // Notiztitel sind ganze Sätze. Mit „ · Name“ dahinter läge fast jeder über
    // den rund 60 Zeichen, die Suchmaschinen zeigen; dann fällt der Zusatz weg.
    title: n.titel.length > 45 ? { absolute: n.titel } : n.titel,
    description: ohneCode(n.kurz),
    alternates: localeAlternates(locale, `/notizen/${n.slug}`),
    openGraph: {
      ...localeOpenGraph(locale, `/notizen/${n.slug}`, ohneCode(n.kurz), getAbout(locale).name),
      type: 'article',
      publishedTime: n.datum,
    },
  };
}

export default async function NotizPage(props: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const params = await props.params;
  const locale = asLocale(params.locale);
  const en = locale === 'en';
  const n = getNotiz(params.slug, locale);
  if (!n) notFound();

  const url = `${SITE_URL}${localePath(locale, `/notizen/${n.slug}`)}`;
  const artikel = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: n.titel,
    description: ohneCode(n.kurz),
    datePublished: n.datum,
    inLanguage: locale,
    keywords: n.schlagworte.join(', '),
    url,
    author: { '@type': 'Person', name: getAbout(locale).name, url: SITE_URL },
  };

  return (
    <div className="relative">
      <TopBar active="/notizen" locale={locale} />
      <JsonLd data={artikel} />

      <main id="main" className="mx-auto max-w-3xl px-6 pb-24 pt-10 sm:px-8 sm:pt-16">
        <article>
          <header className="border-b border-border pb-10">
            <Prompt path={en ? '~/notes' : '~/notizen'} command={`cat ${n.slug}.md`} className="font-mono text-sm" />
            <h1 className="mt-4 font-display text-display-page">{n.titel}</h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-text/90">
              <MitCode text={n.kurz} />
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.65rem] uppercase tracking-widest text-muted-dim">
              <time dateTime={n.datum}>{datumLang(n.datum, locale)}</time>
              <span>{artName(n.art, locale)}</span>
              <ul className="flex flex-wrap gap-2" aria-label={en ? 'Keywords' : 'Schlagworte'}>
                {n.schlagworte.map((s) => (
                  <li key={s} className="rounded-md border border-border px-2 py-0.5 normal-case tracking-normal">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </header>

          <div className="pt-4">
            <NotizBloecke bloecke={n.bloecke} locale={locale} />
          </div>
        </article>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 font-mono text-[0.7rem] uppercase tracking-widest">
          <Link
            href={localePath(locale, '/notizen')}
            className="inline-flex items-center gap-1.5 py-2 text-muted transition-colors hover:text-accent"
          >
            <span aria-hidden>←</span>
            {en ? 'all notes' : 'alle Notizen'}
          </Link>
          <a href={`/${locale}/feed.xml`} type="application/rss+xml" className="inline-block py-2 text-muted transition-colors hover:text-accent">
            RSS
          </a>
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
