import type { Metadata } from 'next';
import Link from '@/app/components/SeitenLink';

import { asLocale, localeAlternates, localeOpenGraph, localePath, LOCALES } from '@/lib/i18n/config';
import { artName, datumLang, getNotizen, ohneCode } from '@/lib/notizen';
import { getAbout } from '@/lib/projects';
import { Footer } from '../../components/Footer';
import { Seitenkopf } from '../../components/Handbuch';
import { TopBar } from '../../components/TopBar';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const TEXT = {
  de: {
    title: 'Notizen',
    description:
      'Datierte Notizen aus dem Betrieb, jede mit Prüfweg oder Begründung. Auch als RSS-Feed.',
    h1: 'Notizen aus dem Betrieb',
    lead: 'Jede Notiz hält einen Befund mit Datum fest. Sie beschreibt, wie es an diesem Tag war, und wird danach nicht nachgeführt. Neue Notizen gibt es auch als RSS-Feed.',
    eintraege: 'Einträge',
    feed: 'RSS-Feed abonnieren',
  },
  en: {
    title: 'Notes',
    description:
      'Dated notes from running my own infrastructure, each with a way to check or a reason. Also as an RSS feed.',
    h1: 'Notes from operations',
    lead: 'Each note records one finding with its date. It describes how things were on that day and is not updated afterwards. New notes are also available as an RSS feed.',
    eintraege: 'entries',
    feed: 'Subscribe via RSS',
  },
} as const;

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await props.params).locale);
  const x = TEXT[locale];
  return {
    title: x.title,
    description: x.description,
    alternates: localeAlternates(locale, '/notizen'),
    openGraph: localeOpenGraph(locale, '/notizen', x.description, getAbout(locale).name),
  };
}

export default async function NotizenPage(props: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await props.params).locale);
  const x = TEXT[locale];
  const notizen = getNotizen(locale);

  return (
    <div className="relative">
      <TopBar active="/notizen" locale={locale} />

      <main id="main" className="mx-auto max-w-4xl px-6 pb-24 pt-10 sm:px-8 sm:pt-16">
        <Seitenkopf path={locale === 'en' ? '~/notes' : '~/notizen'} command="ls -lt" title={x.h1} lead={x.lead} />

        <ol className="mt-12 divide-y divide-border/60 border-t border-border">
          {notizen.map((n) => (
            <li key={n.slug}>
              <Link
                href={localePath(locale, `/notizen/${n.slug}`)}
                className="group grid gap-x-6 gap-y-1.5 py-5 sm:grid-cols-[11rem_minmax(0,1fr)]"
              >
                <span className="flex flex-wrap items-baseline gap-x-3 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-muted-dim sm:flex-col sm:gap-y-1">
                  <time dateTime={n.datum}>{datumLang(n.datum, locale)}</time>
                  <span className="text-term/80">{artName(n.art, locale)}</span>
                </span>
                <span className="max-w-[66ch]">
                  <h2 className="text-[1.05rem] leading-snug text-text transition-colors group-hover:text-accent">{n.titel}</h2>
                  <p className="mt-2 text-[0.92rem] leading-[1.6] text-muted">{ohneCode(n.kurz)}</p>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-[0.9rem] text-muted-dim">
          {/* Ein normaler Link auf eine Datei: kein Next-Link, der würde sie als Seite vorladen. */}
          <a href={`/${locale}/feed.xml`} type="application/rss+xml" className="inline-block py-1 text-muted underline-offset-4 hover:text-accent hover:underline">
            {x.feed} →
          </a>
        </p>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
