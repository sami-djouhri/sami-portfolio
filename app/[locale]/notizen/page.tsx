import type { Metadata } from 'next';
import Link from 'next/link';

import { asLocale, localeAlternates, localeOpenGraph, localePath, LOCALES } from '@/lib/i18n/config';
import { artName, datumLang, getNotizen, ohneCode } from '@/lib/notizen';
import { getAbout } from '@/lib/projects';
import { Footer } from '../../components/Footer';
import { PageHeader } from '../../components/SectionHeader';
import { HeaderVisual } from '../../components/graphics/HeaderVisual';
import { PulseBand } from '../../components/graphics/PulseBand';
import { WindowBar } from '../../components/Terminal';
import { TopBar } from '../../components/TopBar';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const TEXT = {
  de: {
    title: 'Notizen',
    description:
      'Datierte Notizen aus dem Betrieb: Fallen mit Prüfweg, Entscheidungen mit Begründung, Nachberichte. Auch als RSS-Feed.',
    h1: 'Notizen aus dem Betrieb',
    lead: 'Jede Notiz hält einen Befund mit Datum fest. Sie beschreibt, wie es an diesem Tag war, und wird danach nicht nachgeführt. Neue Notizen gibt es auch als RSS-Feed.',
    eintraege: 'Einträge',
    feed: 'RSS-Feed abonnieren',
  },
  en: {
    title: 'Notes',
    description:
      'Dated notes from running my own infrastructure: pitfalls with a way to check them, decisions with their reasons, postmortems. Also as an RSS feed.',
    h1: 'Notes from running it',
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

      <main id="main" className="mx-auto max-w-3xl px-6 pb-32 pt-12 sm:px-8 sm:pt-16">
        {/* `ml-auto w-auto` wie auf /toolbox: über die volle Breite lief das Band
            durch die Überschrift und ließ sie durchgestrichen aussehen. */}
        <HeaderVisual visual={<PulseBand className="ml-auto h-full w-auto opacity-60" />}>
          <PageHeader eyebrow="ls -lt ~/notizen" title={x.h1} lead={x.lead} command />
        </HeaderVisual>

        <section className="mt-12">
          <div className="overflow-hidden rounded-lg border border-border bg-surface/40">
            <WindowBar
              title={locale === 'en' ? '~/notes' : '~/notizen'}
              right={
                <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-dim">
                  {notizen.length.toString().padStart(2, '0')} {x.eintraege}
                </span>
              }
            />
            <ul className="divide-y divide-border/60">
              {notizen.map((n) => (
                <li key={n.slug} className="transition-colors hover:bg-surface-2/40">
                  <Link href={localePath(locale, `/notizen/${n.slug}`)} className="group block p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[0.65rem] uppercase tracking-widest text-muted-dim">
                      <time dateTime={n.datum}>{datumLang(n.datum, locale)}</time>
                      <span aria-hidden>·</span>
                      <span>{artName(n.art, locale)}</span>
                    </div>
                    <h2 className="mt-2 font-mono text-base font-medium text-text transition-colors group-hover:text-accent">
                      {n.titel}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{ohneCode(n.kurz)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <p className="mt-10">
          {/* Ein normaler Link auf eine Datei: kein Next-Link, der würde sie als Seite vorladen. */}
          <a
            href={`/${locale}/feed.xml`}
            type="application/rss+xml"
            className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent"
          >
            {x.feed}
            <span aria-hidden className="ml-1.5">
              →
            </span>
          </a>
        </p>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
