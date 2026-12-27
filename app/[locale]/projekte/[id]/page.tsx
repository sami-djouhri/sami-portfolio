import type { Metadata } from 'next';
import { GithubMarke } from '../../../components/GithubMarke';
import Link from '@/app/components/SeitenLink';
import { notFound } from 'next/navigation';
import { BereichLeiste } from '../../../components/BereichLeiste';

import { AppSymbol } from '../../../components/AppSymbol';
import { ArchitectureDiagram } from '../../../components/ArchitectureDiagram';
import { AppKachel, Werkkarte } from '../../../components/Karten';
import { Footer } from '../../../components/Footer';
import { JsonLd } from '../../../components/JsonLd';
import { SagantaNetz } from '../../../components/SagantaNetz';
import { hatSchaubild, istGezeichnet, istWischbar, Schaubild } from '../../../components/Schaubild';
import { Prompt } from '../../../components/Terminal';
import { TopBar } from '../../../components/TopBar';
import { asLocale, localeAlternates, localePath, localizedSlugPath, LOCALES, type Locale } from '@/lib/i18n/config';
import { kurzbeschreibung } from '@/lib/seo';
import { t } from '@/lib/i18n/dict';
import { getProjectDetail, getSteckbrief } from '@/lib/fallstudien';
import { getUmfang, type BereichText } from '@/lib/umfang';
import { farbeFuer } from '@/lib/farben';
import { ABSCHNITT_NAME, getHandbuch, kurzSatz, sieheAuch } from '@/lib/handbuch';
import {
  appName,
  appRoute,
  getSagantaApp,
  paar,
  PLATTFORM_NAME,
  SAGANTA_APPS,
} from '@/lib/saganta-apps';
import {
  getProject,
  localizedProject,
  localizedStackItem,
  localizedYear,
  PROJECTS,
  type Project,
  type RepoLink,
} from '@/lib/projects';
import { SITE_URL as SITE } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => PROJECTS.map((p) => ({ locale, id: p.id })));
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const locale = asLocale(params.locale);
  const p = getProject(params.id);
  if (!p) return { title: locale === 'en' ? 'Project not found' : 'Projekt nicht gefunden' };
  const tx = localizedProject(p, locale);
  const kurz = kurzSatz(p.id, locale);
  const path = `/${locale}${localizedSlugPath(locale, `/projekte/${p.id}`)}`;
  // Apps in Saganta tragen den Namen der Suite im Titel: „Notizen“ allein
  // war derselbe Titel wie die Rubrik /notizen, „Fitness“ oder „Post“ sagen in
  // einer Trefferliste nichts.
  return {
    title: p.teilVon === 'saganta' ? `${tx.title} · Saganta` : tx.title,
    description: kurzbeschreibung(`${kurz} ${tx.description}`),
    alternates: localeAlternates(locale, `/projekte/${p.id}`),
    openGraph: {
      title: `${tx.title}, ${kurz}`,
      description: kurzbeschreibung(tx.description),
      url: path,
      type: 'article',
      locale: locale === 'en' ? 'en_US' : 'de_DE',
      images: [{ url: `${path}/og.png`, width: 1200, height: 630, alt: `${tx.title}, ${kurz}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${tx.title}, ${kurz}`,
      description: kurzbeschreibung(tx.description),
    },
  };
}

export default async function ProjectDetailPage(props: { params: Promise<{ locale: string; id: string }> }) {
  const params = await props.params;
  const locale = asLocale(params.locale);
  const en = locale === 'en';
  const project = getProject(params.id);
  if (!project) notFound();
  const tx = localizedProject(project, locale);
  const detail = getProjectDetail(project.id, locale);
  const steckbrief = getSteckbrief(project.id, locale);
  const kurz = kurzSatz(project.id, locale);
  const verwandt = sieheAuch(project, PROJECTS.filter((p) => !p.teilVon || p.id === project.id));
  const url = `${SITE}/${locale}${localizedSlugPath(locale, `/projekte/${project.id}`)}`;

  const createdYear = project.year.match(/\d{4}/)?.[0];
  const buildIso = process.env.BUILD_TIME;
  const buildModified =
    buildIso && !Number.isNaN(new Date(buildIso).getTime()) ? new Date(buildIso).toISOString() : undefined;

  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: tx.title,
    headline: tx.title,
    description: `${kurz} ${tx.description}`,
    creator: { '@type': 'Person', name: 'Sami Djouhri' },
    author: { '@type': 'Person', name: 'Sami Djouhri' },
    inLanguage: locale,
    keywords: project.stack.map((s) => localizedStackItem(s, locale)).join(', '),
    url,
    ...(createdYear ? { dateCreated: `${createdYear}-01-01`, datePublished: `${createdYear}-01-01` } : {}),
    ...(buildModified ? { dateModified: buildModified } : {}),
    ...(detail?.architecture ? { abstract: detail.architecture.summary } : {}),
    ...(project.href || project.repo || (project.repos && project.repos.length > 0)
      ? {
          sameAs: [project.href, project.repo, ...(project.repos?.map((r) => r.url) ?? [])].filter(
            (u): u is string => Boolean(u),
          ),
        }
      : {}),
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t(locale, 'nav.startseite'), item: `${SITE}/${locale}` },
      {
        '@type': 'ListItem',
        position: 2,
        name: en ? 'Projects' : 'Projekte',
        item: `${SITE}/${locale}${localizedSlugPath(locale, '/projekte')}`,
      },
      { '@type': 'ListItem', position: 3, name: tx.title, item: url },
    ],
  };

  const app = getSagantaApp(project.id);
  const istApp = Boolean(project.teilVon && app);
  const farbe = farbeFuer(project.id);
  // Funktionen: bei Apps aus lib/saganta-apps.ts, sonst aus dem Steckbrief. Ohne
  // beides traegt die Beschreibung aus lib/projects.ts den Abschnitt.
  const funktionen = app && app.funktionen.de.length > 0 ? (en ? app.funktionen.en : app.funktionen.de) : (steckbrief?.funktionen ?? []);
  // Der volle Umfang (lib/umfang) ersetzt die kurze Liste, wo er erhoben ist.
  const umfang = getUmfang(project.id, locale);
  const beschreibung = funktionen.length > 0 || umfang ? null : tx.description;
  const geschwister = istApp ? SAGANTA_APPS.filter((a) => (a.arbeit ?? a.id) !== project.id) : [];

  return (
    <div className="relative">
      <TopBar active="/projekte" locale={locale} />

      <main id="main" style={{ ['--werk' as string]: farbe }}>
        <div className="mx-auto max-w-6xl px-6 pt-10 sm:px-8 sm:pt-14">
          <nav aria-label={en ? 'Breadcrumb' : 'Brotkrumen'} className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.78rem] text-muted-dim">
            <Prompt path={en ? '~/projects' : '~/projekte'} command={`man ${project.id}`} className="font-mono text-[0.78rem]" />
            <span aria-hidden className="hidden sm:inline">·</span>
            {/* Der Pfad bricht als Ganzes um, nicht mitten zwischen Strich und Name. */}
            <span className="inline-flex items-center gap-x-3 whitespace-nowrap">
              <Link href={localePath(locale, '/projekte')} className="py-1 hover:text-accent">
                {en ? 'Projects' : 'Projekte'}
              </Link>
              {project.teilVon ? (
                <>
                  <span aria-hidden>/</span>
                  <Link href={localePath(locale, '/projekte/saganta')} className="py-1 hover:text-accent">
                    Saganta
                  </Link>
                </>
              ) : null}
            </span>
          </nav>

          {/* Kopf */}
          <header className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                {app ? (
                  <span
                    aria-hidden
                    className="grid h-11 w-11 place-items-center rounded-xl border"
                    style={{ color: farbe, borderColor: `${farbe}66`, backgroundColor: `${farbe}18` }}
                  >
                    <AppSymbol name={app.symbol} className="h-6 w-6" />
                  </span>
                ) : (
                  <span aria-hidden className="h-3 w-3 rounded-full" style={{ backgroundColor: farbe, boxShadow: `0 0 18px ${farbe}` }} />
                )}
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-muted-dim">
                  {project.teilVon ? 'App in Saganta' : getHandbuchName(project.id, en)}
                </span>
              </div>
              <h1 className="boot-anchor mt-5 font-display text-display-title text-text">{tx.title}</h1>
              <p className="mt-5 max-w-[62ch] text-[1.12rem] leading-[1.65] text-text/85">{app && istApp ? paar(app.satz, locale) : kurz}</p>
            </div>
            {app ? (
              <ul className="flex flex-wrap gap-2 lg:justify-end" aria-label={en ? 'Platforms' : 'Plattformen'}>
                {app.plattformen.map((pl) => (
                  <li key={pl} className="rounded-full border border-border px-3 py-1 font-mono text-[0.72rem] text-muted">
                    {paar(PLATTFORM_NAME[pl], locale)}
                  </li>
                ))}
              </ul>
            ) : null}
          </header>

          {/* Bild */}
          {hatSchaubild(project.id) ? (
          <div className="mt-10">
            <Schaubild id={project.id} locale={locale} art="gross" alt={en ? `Screenshot of ${tx.title}` : `Bildschirmfoto von ${tx.title}`} />
            <p className="mt-3 font-mono text-[0.72rem] text-muted-dim">
              {project.bildtext
                ? project.bildtext[en ? 'en' : 'de']
                : project.href
                ? t(locale, 'detail.liveScreenshot')
                : istGezeichnet(project.id)
                  ? en
                    ? 'Drawn view with invented data. The real application is private.'
                    : 'Gezeichnete Ansicht mit erfundenen Daten. Die echte Anwendung ist privat.'
                  : en
                    ? 'Screenshot of the application.'
                    : 'Bildschirmfoto der Anwendung.'}
              {istWischbar(project.id) ? (
                <span className="sm:hidden">{en ? ' Swipe sideways to see all of it.' : ' Zur Seite wischen, um alles zu sehen.'}</span>
              ) : null}
              {project.href ? (
                <a href={project.href} target="_blank" rel="noreferrer" className="ml-3 text-term hover:text-accent">
                  {project.href.replace(/^https?:\/\//, '')} ↗
                </a>
              ) : null}
            </p>
          </div>
          ) : null}
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-x-14 gap-y-12 px-6 sm:px-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <article className="handbuch min-w-0 space-y-16">
            {/* Was es kann */}
            <Abschnitt label={en ? 'What it does' : 'Was es kann'} id="beschreibung">
              {beschreibung ? <p className="max-w-[66ch] text-[1.02rem] leading-[1.75] text-text/90">{beschreibung}</p> : null}
              {umfang ? (
                <UmfangListe bereiche={umfang} farbe={farbe} locale={locale} />
              ) : funktionen.length > 0 ? (
                <>
                  <FunktionsKarten punkte={funktionen.slice(0, FUNKTIONEN_OFFEN)} farbe={farbe} className={beschreibung ? 'mt-8' : ''} />
                  {funktionen.length > FUNKTIONEN_OFFEN ? (
                    <details className="funktionsliste group mt-3">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 py-1 font-mono text-[0.78rem] text-term hover:text-accent">
                        <span aria-hidden className="transition-transform group-open:rotate-90">›</span>
                        <span className="group-open:hidden">
                          {en
                            ? `Show ${funktionen.length - FUNKTIONEN_OFFEN} more functions`
                            : `${funktionen.length - FUNKTIONEN_OFFEN} weitere Funktionen zeigen`}
                        </span>
                        <span className="hidden group-open:inline">{en ? 'Show fewer' : 'Weniger zeigen'}</span>
                      </summary>
                      <FunktionsKarten punkte={funktionen.slice(FUNKTIONEN_OFFEN)} farbe={farbe} className="mt-3" />
                    </details>
                  ) : null}
                </>
              ) : null}
            </Abschnitt>

            {/* Verbunden mit */}
            {app && app.verbindungen.length > 0 ? (
              <Abschnitt label={en ? 'Connected with' : 'Verbunden mit'} id="verbunden">
                <ul className="space-y-3">
                  {app.verbindungen.map((v) => (
                    <li key={v.de} className="rounded-xl border border-border bg-bg-elev/60 p-4">
                      <p className="text-[0.95rem] leading-[1.55] text-text/85">{paar(v, locale)}</p>
                      <p className="mt-2.5 flex flex-wrap gap-2">
                        {v.mit.map((m) => {
                          const ziel = getSagantaApp(m);
                          if (!ziel) return null;
                          return (
                            <Link
                              key={m}
                              href={localePath(locale, appRoute(ziel))}
                              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.8rem] transition-colors hover:text-text"
                              style={{ color: ziel.farbe, borderColor: `${ziel.farbe}55` }}
                            >
                              <AppSymbol name={ziel.symbol} className="h-3.5 w-3.5" />
                              {appName(ziel, locale)}
                            </Link>
                          );
                        })}
                      </p>
                    </li>
                  ))}
                </ul>
              </Abschnitt>
            ) : null}

            {/* Entschieden */}
            {steckbrief ? (
              <Abschnitt label={en ? 'Decided' : 'Entschieden'} id="entschieden">
                <blockquote className="relative rounded-2xl border border-border bg-bg-elev/60 p-6 pl-8 text-[1.05rem] leading-[1.7] text-text/90">
                  <span aria-hidden className="absolute inset-y-6 left-0 w-1 rounded-full" style={{ backgroundColor: farbe }} />
                  {steckbrief.entschieden}
                </blockquote>
              </Abschnitt>
            ) : null}

            {/* Grenzen */}
            {detail?.limits && detail.limits.length > 0 ? (
              <Abschnitt label={en ? 'Limits' : 'Grenzen'} id="grenzen">
                <ul className="space-y-3">
                  {detail.limits.map((l, i) => (
                    <li key={i} data-eintrag className="grid grid-cols-[1rem_1fr] gap-x-2 leading-[1.6] text-muted">
                      <span aria-hidden className="font-mono text-muted-dim">
                        ›
                      </span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </Abschnitt>
            ) : null}

            {/* Aufbau */}
            {detail ? (
              <Abschnitt label={en ? 'How it is built' : 'Aufbau'} id="aufbau">
                <details className="handbuch-aufbau group rounded-2xl border border-border bg-bg-elev/40 p-5">
                  <summary className="cursor-pointer list-none font-mono text-[0.85rem] text-term hover:text-accent">
                    <span aria-hidden className="mr-2 inline-block transition-transform group-open:rotate-90">
                      ›
                    </span>
                    {en
                      ? 'Starting point, architecture, how it is built, decisions, history'
                      : 'Ausgangslage, Architektur, Vorgehen, Entscheidungen, Verlauf'}
                  </summary>
                  <div className="mt-6 space-y-10">
                    <Unterabschnitt title={en ? 'Starting point' : 'Ausgangslage'} id="ausgangslage">
                      <p className="leading-[1.7] text-text/90">{detail.problem}</p>
                    </Unterabschnitt>

                    {detail.architecture ? (
                      <Unterabschnitt title={en ? 'Architecture' : 'Architektur'} id="architektur">
                        <ArchitectureDiagram architecture={detail.architecture} locale={locale} />
                      </Unterabschnitt>
                    ) : null}

                    {detail.approach.length + detail.result.length > 0 ? (
                      <Unterabschnitt title={en ? 'How it is built' : 'So ist es gebaut'} id="vorgehen">
                        <div className="space-y-5">
                          {detail.approach.map((x, i) => (
                            <p key={`a${i}`} data-eintrag className="leading-[1.7] text-text/90">
                              {x}
                            </p>
                          ))}
                          {detail.result.map((x, i) => (
                            <p key={`r${i}`} data-eintrag className="leading-[1.7] text-text/90">
                              {x}
                            </p>
                          ))}
                        </div>
                      </Unterabschnitt>
                    ) : null}

                    {detail.decisions.length > 0 ? (
                      <Unterabschnitt title={en ? 'Decisions' : 'Entscheidungen'} id="entscheidungen">
                        <div className="space-y-7">
                          {detail.decisions.map((d) => (
                            <div key={d.title} data-eintrag>
                              <p className="font-display text-xl leading-snug text-text">{d.title}</p>
                              <p className="mt-2 leading-[1.7] text-muted">{d.body}</p>
                            </div>
                          ))}
                        </div>
                      </Unterabschnitt>
                    ) : null}

                    {detail.timeline && detail.timeline.length > 0 ? (
                      <Unterabschnitt title={en ? 'History' : 'Verlauf'} id="verlauf">
                        <ol className="space-y-3">
                          {detail.timeline.map((ev, i) => (
                            <li key={i} className="grid gap-x-5 sm:grid-cols-[9rem_1fr]">
                              <span className="font-mono text-[0.78rem] uppercase tracking-[0.1em] text-accent">{ev.when}</span>
                              <span className="leading-[1.6] text-text/85">{ev.what}</span>
                            </li>
                          ))}
                        </ol>
                      </Unterabschnitt>
                    ) : null}
                  </div>
                </details>
              </Abschnitt>
            ) : null}
          </article>

          {/* Seitenleiste */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <section id="betrieb" aria-labelledby="betrieb-titel" className="rounded-2xl border border-border bg-bg-elev/70 p-6">
              <h2 id="betrieb-titel" className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-term">
                {en ? 'Operation' : 'Betrieb'}
              </h2>
              <dl className="mt-5 space-y-4">
                {steckbrief ? (
                  <Feld label={en ? 'Running' : 'Läuft'}>{steckbrief.laeuft}</Feld>
                ) : (
                  <Feld label={en ? 'Since' : 'Seit'}>{localizedYear(project.year, locale)}</Feld>
                )}
                {steckbrief ? <Feld label={en ? 'Scope' : 'Umfang'}>{steckbrief.umfang}</Feld> : null}
                <Feld label={en ? 'My part' : 'Mein Anteil'}>{tx.role}</Feld>
                {project.stack.length > 0 ? (
                  <Feld label={en ? 'Technology' : 'Technik'}>
                    <span className="flex flex-wrap gap-1.5 pt-0.5">
                      {project.stack.map((x) => (
                        <span key={x} className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[0.7rem] text-muted">
                          {localizedStackItem(x, locale)}
                        </span>
                      ))}
                    </span>
                  </Feld>
                ) : null}
              </dl>
            </section>
            <Quelltext project={project} locale={locale} />
          </aside>
        </div>

        {/* Saganta: alle Apps */}
        {project.id === 'saganta' ? (
          <section id="apps" aria-labelledby="apps-titel" className="mx-auto mt-24 max-w-6xl scroll-mt-20 px-6 sm:px-8">
            <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
              <div>
                <h2 id="apps-titel" className="font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-none text-text">
                  {en ? `The ${SAGANTA_APPS.length} apps` : `Die ${SAGANTA_APPS.length} Apps`}
                </h2>
                <p className="mt-4 max-w-[54ch] text-[1rem] leading-[1.65] text-muted">
                  {en
                    ? 'Each app has a page of its own with what it does and which other apps it exchanges data with. Every arc in the diagram is one such link.'
                    : 'Jede App hat eine eigene Seite: was sie kann und mit welchen anderen Apps sie Daten tauscht. Jeder Bogen im Bild ist eine solche Verbindung.'}
                </p>
              </div>
              <div className="mx-auto w-full max-w-[28rem]">
                <SagantaNetz locale={locale} />
              </div>
            </div>
            <ul className="mt-10 grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4">
              {SAGANTA_APPS.map((a) => (
                <li key={a.id} className="flex">
                  <AppKachel app={a} locale={locale} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Weitere Apps in Saganta: eine Reihe, die verbundenen stehen schon oben unter Verbunden mit */}
        {istApp ? (
          <section aria-labelledby="geschwister-titel" className="mx-auto mt-24 max-w-6xl px-6 sm:px-8">
            <h2 id="geschwister-titel" className="font-display text-[2rem] leading-none text-text">
              {en ? 'More apps in Saganta' : 'Weitere Apps in Saganta'}
            </h2>
            <nav aria-label={en ? 'All apps' : 'Alle Apps'} className="mt-8 flex flex-wrap gap-2">
              {geschwister.map((a) => (
                <Link
                  key={a.id}
                  href={localePath(locale, appRoute(a))}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[0.82rem] text-muted transition-colors hover:border-border-strong hover:text-text"
                >
                  <span style={{ color: a.farbe }}>
                    <AppSymbol name={a.symbol} className="h-3.5 w-3.5" />
                  </span>
                  {appName(a, locale)}
                </Link>
              ))}
            </nav>
          </section>
        ) : null}

        {/* Siehe auch */}
        {!istApp && verwandt.length > 0 ? (
          <section id="siehe-auch" aria-labelledby="siehe-auch-titel" className="mx-auto mt-24 max-w-6xl px-6 sm:px-8">
            <h2 id="siehe-auch-titel" className="font-display text-[2rem] leading-none text-text">
              {en ? 'See also' : 'Siehe auch'}
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {verwandt.map((p) => (
                <li key={p.id} className="flex">
                  <Werkkarte project={p} locale={locale} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="mx-auto mt-16 max-w-6xl px-6 pb-24 text-[0.9rem] sm:px-8">
          <Link href={localePath(locale, '/projekte')} className="inline-block py-1 text-muted underline-offset-4 hover:text-accent hover:underline">
            {en ? 'All projects' : 'Alle Projekte'} →
          </Link>
        </p>
      </main>

      <Footer locale={locale} />
      <JsonLd data={projectJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
    </div>
  );
}

function getHandbuchName(id: string, en: boolean): string {
  const a = getHandbuch(id).abschnitt;
  return en ? ABSCHNITT_NAME[a].en : ABSCHNITT_NAME[a].de;
}

function Abschnitt({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="mb-5 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-term">{label}</h2>
      {children}
    </section>
  );
}

/**
 * Der volle Umfang einer Arbeit: Bereiche mit Titel, optionalem Satz und den
 * Punkten. Ab vier Bereichen steht oben eine Sprungleiste, am Handy ist die
 * Liste sonst mehrere Bildschirme lang.
 */
/** So viele Funktionen einer App stehen offen, der Rest klappt auf. */
const FUNKTIONEN_OFFEN = 4;

function FunktionsKarten({ punkte, farbe, className = '' }: { punkte: string[]; farbe: string; className?: string }) {
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      {punkte.map((f) => (
        <li key={f} className="flex gap-3 rounded-xl border border-border bg-bg-elev/60 p-4 text-[0.94rem] leading-[1.55] text-text/85">
          <span aria-hidden className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: farbe }} />
          <span>{f}</span>
        </li>
      ))}
    </ul>
  );
}

function UmfangListe({ bereiche, farbe, locale }: { bereiche: BereichText[]; farbe: string; locale: Locale }) {
  const en = locale === 'en';
  const anker = (i: number) => `bereich-${i + 1}`;
  return (
    <div>
      {bereiche.length >= 4 ? <BereichLeiste titel={bereiche.map((b) => b.titel)} label={en ? 'Areas' : 'Bereiche'} /> : null}
      <div className="space-y-4">
        {bereiche.map((b, i) => {
          const ziel = b.arbeit ? getProject(b.arbeit) : undefined;
          const zielApp = b.arbeit ? getSagantaApp(b.arbeit) : undefined;
          const href = zielApp ? appRoute(zielApp) : ziel ? `/projekte/${ziel.id}` : undefined;
          return (
            <section
              key={b.titel}
              id={anker(i)}
              data-bereich
              className="scroll-mt-32 rounded-2xl border border-border bg-bg-elev/50 p-5 sm:p-6"
            >
              <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[1.05rem] font-medium text-text">
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden className="h-2 w-2 rounded-full" style={{ backgroundColor: zielApp?.farbe ?? farbe }} />
                  {b.titel}
                </span>
                {href ? (
                  <Link href={localePath(locale, href)} className="inline-block py-1 font-mono text-[0.75rem] text-term hover:text-accent">
                    {en ? 'own page' : 'eigene Seite'} →
                  </Link>
                ) : null}
              </h3>
              {b.satz ? <p className="mt-2 max-w-[66ch] text-[0.94rem] leading-[1.6] text-muted">{b.satz}</p> : null}
              {/* Der Satz ist die Kurzfassung, die Punkte klappen auf. Ohne Satz stehen sie offen,
                  sonst bliebe von einem Bereich nur die Ueberschrift. */}
              <details className="funktionsliste group mt-3" open={!b.satz}>
                <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 py-1 font-mono text-[0.78rem] text-term hover:text-accent">
                  <span aria-hidden className="transition-transform group-open:rotate-90">›</span>
                  <span className="group-open:hidden">
                    {en ? `Show ${b.punkte.length} functions` : `${b.punkte.length} Funktionen zeigen`}
                  </span>
                  <span className="hidden group-open:inline">{en ? 'Hide functions' : 'Funktionen einklappen'}</span>
                </summary>
                <ul className="mt-3 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
                  {b.punkte.map((p) => (
                    <li key={p} data-eintrag className="grid grid-cols-[0.9rem_1fr] gap-x-1.5 text-[0.93rem] leading-[1.55] text-text/85">
                      <span aria-hidden className="font-mono text-muted-dim">
                        ›
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </details>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function Unterabschnitt({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h3 className="mb-4 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-muted-dim">{title}</h3>
      {children}
    </section>
  );
}

function Feld({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-muted-dim">{label}</dt>
      <dd className="mt-1.5 text-[0.92rem] leading-[1.55] text-text/85">{children}</dd>
    </div>
  );
}

function Quelltext({ project, locale }: { project: Project; locale: Locale }) {
  const en = locale === 'en';
  const repoHost = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '');
  const repos: RepoLink[] =
    project.repos && project.repos.length > 0
      ? project.repos
      : project.repo
        ? [{ url: project.repo, label: en ? 'source' : 'Quelltext' }]
        : [];
  if (repos.length === 0) return null;
  const hinweis = en
    ? 'Curated, sanitized excerpts from otherwise private infrastructure, published as a snapshot without internal addresses, hostnames or secrets.'
    : 'Kuratierte, bereinigte Auszüge aus sonst privater Infrastruktur, als Momentaufnahme veröffentlicht, ohne interne Adressen, Hostnamen oder Geheimnisse.';
  return (
    <section id="quelltext" aria-labelledby="quelltext-titel" className="rounded-2xl border border-border bg-bg-elev/70 p-6">
      <h2 id="quelltext-titel" className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-term">
        {en ? 'Source on GitHub' : 'Quelltext auf GitHub'}
      </h2>
      <ul className="mt-4 space-y-4">
        {repos.map((r) => {
          const note = en ? (r.noteEn ?? r.note) : r.note;
          return (
            <li key={r.url}>
              <a href={r.url} target="_blank" rel="noreferrer" className="group block font-mono text-[0.85rem]">
                <span className="flex items-center gap-2 text-text group-hover:text-accent">
                  <GithubMarke size={13} className="shrink-0 text-muted-dim group-hover:text-accent" />
                  {en ? (r.labelEn ?? r.label) : r.label}
                </span>
                <span className="mt-0.5 block text-[0.75rem] text-muted-dim">{repoHost(r.url)} ↗</span>
              </a>
              {note ? <p className="mt-1.5 text-[0.85rem] leading-[1.5] text-muted">{note}</p> : null}
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-[0.78rem] leading-relaxed text-muted-dim">{hinweis}</p>
    </section>
  );
}
