import type { Metadata } from 'next';

import { getAbout, PROJECTS } from '@/lib/projects';
import { ABSCHNITT_NAME, ABSCHNITT_SATZ, nachAbschnitt } from '@/lib/handbuch';
import { asLocale, localeAlternates, localeOpenGraph, localePath, type Locale } from '@/lib/i18n/config';
import { SAGANTA_APPS } from '@/lib/saganta-apps';
import { AppKachel, Werkkarte } from '../../components/Karten';
import { Footer } from '../../components/Footer';
import { Prompt } from '../../components/Terminal';
import { TopBar } from '../../components/TopBar';

const DESC: Record<Locale, string> = {
  de: 'Alle Projekte: Saganta mit jeder App einzeln, dazu weitere Anwendungen und der Betrieb. Jedes Projekt hat eine eigene Seite.',
  en: 'All projects: Saganta with each app on its own, plus further applications and operations. Every project has its own page.',
};

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = asLocale((await props.params).locale);
  const en = locale === 'en';
  const title = en ? 'Projects' : 'Projekte';
  return {
    title,
    description: DESC[locale],
    alternates: localeAlternates(locale, '/projekte'),
    openGraph: localeOpenGraph(locale, '/projekte', DESC[locale], getAbout(locale).name),
  };
}

export default async function ProjektePage(props: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await props.params).locale);
  const en = locale === 'en';
  const gruppen = nachAbschnitt(PROJECTS);

  const saganta = PROJECTS.find((p) => p.id === 'saganta');

  return (
    <div className="relative">
      <TopBar active="/projekte" locale={locale} />

      <main id="main" className="mx-auto max-w-6xl px-6 pb-24 pt-10 sm:px-8 sm:pt-16">
        <Prompt path={en ? '~/projects' : '~/projekte'} command="ls -l" className="font-mono text-sm" />
        <h1 className="mt-4 font-display text-display-page text-text">{en ? 'Projects' : 'Projekte'}</h1>
        <p className="mt-4 max-w-[62ch] text-[1.05rem] leading-[1.7] text-text/85">
          {en
            ? 'Everything here is in operation or being built. Saganta and its apps come first, then further applications and operations. Each project has its own page.'
            : 'Alles hier läuft oder ist im Bau. Oben steht Saganta mit seinen Apps, darunter weitere Anwendungen und der Betrieb. Jedes Projekt hat eine eigene Seite.'}
        </p>

        {saganta ? (
          <section className="mt-16" aria-labelledby="saganta-titel">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border pb-3">
              <h2 id="saganta-titel" className="font-display text-[2.2rem] leading-none text-text">
                Saganta
              </h2>
              <a
                href={localePath(locale, '/projekte/saganta')}
                data-arbeit="saganta"
                className="inline-block py-1 font-mono text-[0.8rem] text-accent hover:text-accent-bright"
              >
                {en ? `${SAGANTA_APPS.length} apps, one account →` : `${SAGANTA_APPS.length} Apps, ein Konto →`}
              </a>
            </div>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4">
              {SAGANTA_APPS.map((a) => (
                <li key={a.id} className="flex">
                  <AppKachel app={a} locale={locale} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {gruppen.map((g) => {
          const liste = g.projekte.filter((p) => p.id !== 'saganta');
          if (liste.length === 0) return null;
          return (
            <section key={g.abschnitt} className="mt-20" aria-labelledby={`abschnitt-${g.abschnitt}`}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-border pb-3">
                <h2 id={`abschnitt-${g.abschnitt}`} className="font-display text-[2.2rem] leading-none text-text">
                  {g.abschnitt === 1
                    ? en
                      ? 'More applications'
                      : 'Weitere Anwendungen'
                    : en
                      ? ABSCHNITT_NAME[g.abschnitt].en
                      : ABSCHNITT_NAME[g.abschnitt].de}
                </h2>
                <span className="text-[0.9rem] text-muted-dim">
                  {en ? ABSCHNITT_SATZ[g.abschnitt].en : ABSCHNITT_SATZ[g.abschnitt].de}
                </span>
              </div>
              <ul className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {liste.map((p) => (
                  <li key={p.id} className="flex">
                    <Werkkarte project={p} locale={locale} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>

      <Footer locale={locale} />
    </div>
  );
}
