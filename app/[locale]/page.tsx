import type { Metadata } from 'next';
import Link from '@/app/components/SeitenLink';

import { getAbout, getProject, localizedProject, PROJECTS } from '@/lib/projects';
import { GITHUB_PROFIL, GITHUB_REPOS, repoUrl } from '@/lib/github';
import { getZiel } from '@/lib/cv';
import { PGP_KEY_URL } from '@/lib/site';
import { getHandbuch } from '@/lib/handbuch';
import { istBewerbung } from '@/lib/modus';
import { appsNachBereich, paar, SAGANTA_APPS } from '@/lib/saganta-apps';
import {
  asLocale,
  localeAlternates,
  localeOpenGraph,
  localePath,
  type Locale,
} from '@/lib/i18n/config';
import { Ansicht } from '../components/ansichten';
import { AppKachel, Werkkarte } from '../components/Karten';
import { Footer } from '../components/Footer';
import { GithubMarke } from '../components/GithubMarke';
import { SagantaNetz } from '../components/SagantaNetz';
import { Prompt } from '../components/Terminal';
import { TopBar } from '../components/TopBar';

function restSpalten(anzahl: number, i: number): string {
  if (i !== anzahl - 1) return '';
  const sm = anzahl % 2 === 1 ? 'sm:col-span-2 ' : '';
  return sm + ['lg:col-span-1', 'lg:col-span-3', 'lg:col-span-2'][anzahl % 3];
}

const HOME_DESC: Record<Locale, { description: string; og: string }> = {
  de: {
    description:
      'Sami Djouhri baut und betreibt eigene Systeme. Dazu gehören ein Homelab, die App-Suite Saganta und lokale Sprachmodelle.',
    og: 'Systeme, die ich selbst baue und betreibe, darunter Saganta und das Homelab.',
  },
  en: {
    description:
      'Sami Djouhri builds and runs his own systems. They include a homelab, the app suite Saganta and local language models.',
    og: 'Systems I build and run myself, among them Saganta and the homelab.',
  },
};

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await props.params).locale);
  return {
    description: HOME_DESC[locale].description,
    openGraph: localeOpenGraph(locale, '', HOME_DESC[locale].og, getAbout(locale).name),
    alternates: localeAlternates(locale, ''),
  };
}


export default async function HomePage(props: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await props.params).locale);
  const en = locale === 'en';
  const about = getAbout(locale);
  const saganta = PROJECTS.find((p) => p.id === 'saganta');
  // Nebenprojekte stehen am Ende der Reihe.
  const NEBENPROJEKTE = ['stagefall'];
  const anwendungen = PROJECTS.filter((p) => !p.teilVon && p.id !== 'saganta' && getHandbuch(p.id).abschnitt === 1).sort(
    (x, y) => Number(NEBENPROJEKTE.includes(x.id)) - Number(NEBENPROJEKTE.includes(y.id)),
  );
  const betrieb = PROJECTS.filter((p) => !p.teilVon && getHandbuch(p.id).abschnitt === 8);
  const [betriebErst, ...betriebRest] = betrieb;
  // Repos je Projekt fuer die Handy-Fassung des Abschnitts „Offener Quelltext“;
  // App-Repos haengen an Saganta.
  const repoGruppen: { id?: string; titel: string; repos: typeof GITHUB_REPOS }[] = [];
  for (const r of GITHUB_REPOS) {
    const p = r.arbeit ? getProject(r.arbeit) : undefined;
    const ziel = p?.teilVon ? getProject(p.teilVon) : p;
    const id = ziel?.id;
    let g = repoGruppen.find((x) => x.id === id);
    if (!g) {
      g = { id, titel: ziel ? localizedProject(ziel, locale).title : en ? 'This website' : 'Diese Seite', repos: [] };
      repoGruppen.push(g);
    }
    g.repos.push(r);
  }

  return (
    <div className="relative">
      <TopBar active="/" locale={locale} />

      <main id="main">
        {/* Kopf */}
        <section aria-labelledby="whoami" className="mx-auto grid max-w-6xl items-center gap-x-12 gap-y-14 px-6 pb-8 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div>
            <Prompt command="whoami" className="font-mono text-sm" />
            <h1 id="whoami" className="boot-anchor mt-4 font-display text-display-hero text-text">
              {about.name}
            </h1>
            <p className="mt-6 max-w-[56ch] text-[1.1rem] leading-[1.7] text-text/85">
              {en
                ? 'I build and run my own systems. They include a homelab on my own hardware and rented servers, Saganta with its apps for everyday life, and language models I run myself.'
                : 'Ich baue und betreibe eigene Systeme. Dazu gehören ein Homelab auf eigener Hardware und gemieteten Servern, Saganta mit seinen Apps für den Alltag und Sprachmodelle, die ich selbst betreibe.'}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#saganta"
                className="rounded-full bg-accent px-5 py-2.5 text-[0.92rem] font-medium text-bg transition-colors hover:bg-accent-bright"
              >
                {en ? `See the ${SAGANTA_APPS.length} apps` : `Die ${SAGANTA_APPS.length} Apps ansehen`}
              </a>
              <Link
                href={localePath(locale, '/projekte')}
                className="rounded-full border border-border-strong px-5 py-2.5 text-[0.92rem] text-text transition-colors hover:border-accent hover:text-accent"
              >
                {en ? 'All projects' : 'Alle Projekte'}
              </Link>
              <a
                href="#quelltext"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-[0.92rem] text-text transition-colors hover:border-accent hover:text-accent"
              >
                <GithubMarke size={15} />
                {en ? 'Source on GitHub' : 'Quelltext auf GitHub'}
              </a>
            </div>
            <p className="mt-6 font-mono text-[0.8rem] text-muted-dim">
              {about.location}
              {istBewerbung ? (
                <>
                  {' · '}
                  {en ? 'open for' : 'offen für'} {getZiel(locale)}
                </>
              ) : null}
            </p>
          </div>

          {/* Zwei gezeichnete Ansichten, erfundene Daten */}
          {/* Am Handy nur das Telefon, groß: die Collage schrumpfte bei 390 px auf Briefmarkengröße. */}
          <div className="relative mx-auto w-[68%] max-w-[17rem] sm:hidden">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-10 -z-10 opacity-70 blur-3xl"
              style={{ background: 'radial-gradient(55% 50% at 50% 45%, rgba(255,225,77,0.14), transparent 70%), radial-gradient(50% 45% at 30% 70%, rgba(122,162,255,0.16), transparent 70%)' }}
            />
            <div className="drop-shadow-2xl">
              <Ansicht id="einkaufsliste" en={en} />
            </div>
          </div>
          <div className="kopf-collage relative hidden pb-[12%] pr-[14%] sm:block">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-y-8 inset-x-0 -z-10 rounded-[3rem] opacity-70 blur-3xl sm:-inset-8"
              style={{ background: 'radial-gradient(60% 55% at 40% 40%, rgba(122,162,255,0.18), transparent 70%), radial-gradient(45% 45% at 85% 80%, rgba(255,225,77,0.14), transparent 70%)' }}
            />
            <div className="drop-shadow-2xl">
              <Ansicht id="kalender" en={en} />
            </div>
            <div className="absolute bottom-0 right-0 w-[31%] drop-shadow-2xl">
              <Ansicht id="einkaufsliste" en={en} />
            </div>
          </div>
        </section>

        {/* Saganta */}
        <section id="saganta" aria-labelledby="saganta-titel" className="mx-auto mt-24 max-w-6xl scroll-mt-20 px-6 sm:px-8">
          <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
            <div>
              <Prompt command="ls saganta/" className="font-mono text-sm" />
              <h2 id="saganta-titel" className="mt-4 font-display text-display-title text-text">
                Saganta
              </h2>
              <p className="mt-5 max-w-[54ch] text-[1.08rem] leading-[1.7] text-text/85">
                {en
                  ? `My private suite for everyday life: ${SAGANTA_APPS.length} apps of my own under one account, in the browser and on Android. The apps pass data to each other. The shopping list fills itself from stock and meal plan, and birthdays from contacts show up in the calendar.`
                  : `Meine private Suite für den Alltag: ${SAGANTA_APPS.length} eigene Apps mit einem Konto, im Browser und auf Android. Die Apps reichen sich die Daten weiter. So füllt sich die Einkaufsliste aus Lager und Essensplan, und Geburtstage aus den Kontakten stehen im Kalender.`}
              </p>
              <p className="mt-4 max-w-[54ch] text-[0.95rem] leading-[1.65] text-muted">
                {en
                  ? 'Everything runs on my own computers at home, only inside my own network. The pictures are drawn with invented data, because the real apps hold real data.'
                  : 'Alles läuft auf eigenen Rechnern im Haus, nur im eigenen Netz. Die Bilder sind gezeichnet und zeigen erfundene Daten, weil die echten Apps echte Daten tragen.'}
              </p>
              {saganta ? (
                <Link
                  href={localePath(locale, '/projekte/saganta')}
                  data-arbeit="saganta"
                  className="group mt-6 inline-flex items-center gap-2 py-1 text-[0.95rem] text-accent hover:text-accent-bright"
                >
                  {en ? 'How Saganta is built' : 'Wie Saganta gebaut ist'}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              ) : null}
            </div>
            <div className="mx-auto w-full max-w-[30rem]">
              <SagantaNetz locale={locale} />
            </div>
          </div>

          {/* Nach Lebensbereichen statt in Katalogreihenfolge: wer die Seite liest,
              sucht „was hilft mir beim Haushalt“, nicht den dritten Eintrag einer Liste. */}
          <div className="mt-12 space-y-9">
            {appsNachBereich().map(({ bereich, apps }) => (
              <div key={bereich.kennung}>
                <h3 className="font-mono text-[0.78rem] uppercase tracking-[0.14em] text-muted">
                  {paar(bereich.name, locale)}
                </h3>
                <ul className="reveal-group mt-3 grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
                  {apps.map((a) => (
                    <li key={a.id} className="flex">
                      <AppKachel app={a} locale={locale} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Betrieb: Homelab und Saganta stehen vorn, die uebrigen Anwendungen danach. */}
        <section aria-labelledby="betrieb-titel" className="mx-auto mt-28 max-w-6xl px-6 sm:px-8">
          <Prompt command="systemctl status" className="font-mono text-sm" />
          <h2 id="betrieb-titel" className="mt-4 font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-none text-text">
            {en ? 'Operations' : 'Betrieb'}
          </h2>
          <p className="mt-4 max-w-[60ch] text-[1rem] leading-[1.65] text-muted">
            {en ? 'What keeps the house running, and the tools I built for it.' : 'Was das Haus am Laufen hält, und die Werkzeuge, die ich dafür gebaut habe.'}
          </p>
          <ul className="reveal-group mt-10 grid gap-5 md:grid-cols-2">
            {betriebErst ? (
              <li className="flex md:col-span-2">
                <Werkkarte project={betriebErst} locale={locale} gross />
              </li>
            ) : null}
            {betriebRest.map((p, i) => {
              const allein = betriebRest.length % 2 === 1 && i === betriebRest.length - 1;
              return (
                <li key={p.id} className={`flex ${allein ? 'md:col-span-2' : ''}`}>
                  <Werkkarte project={p} locale={locale} breit={allein} />
                </li>
              );
            })}
          </ul>
        </section>

        {/* Weitere Anwendungen */}
        <section id="arbeiten" aria-labelledby="arbeiten-titel" className="mx-auto mt-28 max-w-6xl px-6 sm:px-8">
          <Prompt command={en ? 'ls projects/' : 'ls projekte/'} className="font-mono text-sm" />
          <h2 id="arbeiten-titel" className="mt-4 font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-none text-text">
            {en ? 'More applications' : 'Weitere Anwendungen'}
          </h2>
          <p className="mt-4 max-w-[60ch] text-[1rem] leading-[1.65] text-muted">
            {en ? 'Applications outside the suite that other people use as well. Some of them are public.' : 'Anwendungen außerhalb der Suite, die auch andere benutzen. Einige davon sind öffentlich.'}
          </p>
          <ul className="reveal-group mt-10 grid gap-5 md:grid-cols-2">
            {anwendungen.map((p, i) => {
              const allein = anwendungen.length % 2 === 1 && i === anwendungen.length - 1;
              return (
                <li key={p.id} className={`flex ${allein ? 'md:col-span-2' : ''}`}>
                  <Werkkarte project={p} locale={locale} breit={allein} />
                </li>
              );
            })}
          </ul>
        </section>

        {/* Offener Quelltext */}
        <section id="quelltext" aria-labelledby="quelltext-titel" className="mx-auto mt-28 max-w-6xl scroll-mt-20 px-6 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div>
              <Prompt command="gh repo list" className="font-mono text-sm" />
              <h2 id="quelltext-titel" className="mt-4 font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-none text-text">
                {en ? 'Open source' : 'Offener Quelltext'}
              </h2>
              <p className="mt-4 max-w-[60ch] text-[1rem] leading-[1.65] text-muted">
                {en
                  ? `${GITHUB_REPOS.length} repositories on GitHub, taken from the code that runs here. They are published as cleaned snapshots, without internal addresses or secrets.`
                  : `${GITHUB_REPOS.length} Repositories auf GitHub, aus dem Code, der hier läuft. Sie erscheinen als bereinigte Stände, ohne interne Adressen und ohne Geheimnisse.`}
              </p>
            </div>
            <a
              href={GITHUB_PROFIL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-accent px-5 py-2.5 text-[0.92rem] font-medium text-bg transition-colors hover:bg-accent-bright"
            >
              <GithubMarke size={16} />
              {en ? 'Profile on GitHub' : 'Profil auf GitHub'}
              <span aria-hidden>↗</span>
            </a>
          </div>
          {/* Am Handy nach Projekt gebuendelt, sechzehn Karten untereinander waren rund
              2400 px lang; ab sm die Karten mit Satz. */}
          <ul className="mt-8 divide-y divide-border/60 border-y border-border sm:hidden">
            {repoGruppen.map((g) => (
              <li key={g.id ?? 'seite'} className="py-3.5">
                {g.id ? (
                  <Link href={localePath(locale, `/projekte/${g.id}`)} className="inline-block py-1 text-[0.95rem] text-text hover:text-accent">
                    {g.titel} <span aria-hidden className="text-muted-dim">→</span>
                  </Link>
                ) : (
                  <span className="text-[0.95rem] text-text">{g.titel}</span>
                )}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {g.repos.map((r) => (
                    <a
                      key={r.name}
                      href={repoUrl(r.name)}
                      target="_blank"
                      rel="noreferrer"
                      title={en ? r.satz.en : r.satz.de}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-[0.75rem] text-muted hover:border-accent hover:text-accent"
                    >
                      <GithubMarke size={11} />
                      {r.name}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <ul className="reveal-group mt-10 hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {GITHUB_REPOS.map((r, i) => {
              const arbeit = r.arbeit ? getProject(r.arbeit) : undefined;
              return (
                <li key={r.name} className={`${restSpalten(GITHUB_REPOS.length, i)} relative flex flex-col rounded-xl border border-border bg-bg-elev/60 px-4 py-3 transition-colors sm:p-4 hover:border-border-strong`}>
                  <a
                    href={repoUrl(r.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2 font-mono text-[0.92rem] text-text after:absolute after:inset-0 after:rounded-xl hover:text-accent focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
                  >
                    <GithubMarke size={14} className="shrink-0 text-muted-dim group-hover:text-accent" />
                    <span>{r.name}</span>
                    <span aria-hidden className="ml-auto text-muted-dim group-hover:text-accent">↗</span>
                  </a>
                  <p className="mt-1.5 line-clamp-2 text-[0.88rem] leading-[1.55] text-muted sm:mt-2 sm:line-clamp-none">{en ? r.satz.en : r.satz.de}</p>
                  <p className="mt-auto pt-2 font-mono text-[0.72rem] text-muted-dim sm:pt-3">
                    {arbeit ? (
                      <Link
                        href={localePath(locale, `/projekte/${arbeit.id}`)}
                        className="relative z-10 underline-offset-4 hover:text-accent hover:underline"
                      >
                        {en ? 'part of' : 'gehört zu'} {localizedProject(arbeit, locale).title}
                      </Link>
                    ) : (
                      <span>{en ? 'this website' : 'diese Seite'}</span>
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="mx-auto mt-28 max-w-6xl px-6 pb-24 sm:px-8">
          {/* mail */}
          <section aria-labelledby="kontakt-titel" className="grid gap-x-12 gap-y-8 rounded-2xl border border-border bg-bg-elev/70 p-7 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center md:p-9">
            <div>
            <Prompt command="mail sami" className="font-mono text-sm" />
            <h2 id="kontakt-titel" className="mt-4 font-display text-[2rem] leading-none text-text">
              {en ? 'Contact' : 'Kontakt'}
            </h2>
            <p className="mt-4 text-[0.95rem] leading-[1.65] text-muted">
              {en ? 'A question about one of the projects, or feedback: a short message is enough.' : 'Eine Frage zu einem Projekt oder Feedback: eine kurze Nachricht reicht.'}
            </p>
            <Link
              href={localePath(locale, '/kontakt')}
              className="mt-6 inline-flex rounded-full bg-accent px-5 py-2.5 text-[0.92rem] font-medium text-bg transition-colors hover:bg-accent-bright"
            >
              {en ? 'Write a message' : 'Nachricht schreiben'}
            </Link>
            </div>
            {/* Die Wege, alle mit Ziel auf dieser Seite oder bei GitHub; die Daten selbst stehen auf /kontakt. */}
            <ul className="divide-y divide-border/60 border-y border-border/60 font-mono text-[0.85rem]">
              {[
                { href: `${localePath(locale, '/kontakt')}#schreiben`, name: en ? 'Form' : 'Formular', satz: en ? 'answer by email' : 'Antwort per Mail' },
                { href: `${localePath(locale, '/kontakt')}#verschluesselt`, name: 'Signal', satz: en ? 'on the contact page' : 'auf der Kontaktseite' },
                { href: PGP_KEY_URL, name: 'PGP', satz: 'pgp-key.asc', datei: true },
                { href: GITHUB_PROFIL, name: 'GitHub', satz: en ? 'profile and code' : 'Profil und Quelltext', fremd: true },
              ].map((w) => (
                <li key={w.name}>
                  {w.fremd || w.datei ? (
                    <a href={w.href} {...(w.fremd ? { target: '_blank', rel: 'noreferrer' } : {})} className="group flex items-baseline gap-3 py-2.5 text-text hover:text-accent">
                      <span className="w-20 shrink-0">{w.name}</span>
                      <span className="text-muted-dim group-hover:text-accent">{w.satz}</span>
                      <span aria-hidden className="ml-auto text-muted-dim group-hover:text-accent">{w.fremd ? '↗' : '↓'}</span>
                    </a>
                  ) : (
                    <Link href={w.href} className="group flex items-baseline gap-3 py-2.5 text-text hover:text-accent">
                      <span className="w-20 shrink-0">{w.name}</span>
                      <span className="text-muted-dim group-hover:text-accent">{w.satz}</span>
                      <span aria-hidden className="ml-auto text-muted-dim group-hover:text-accent">→</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
