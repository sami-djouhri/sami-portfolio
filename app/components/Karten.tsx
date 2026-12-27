import type { ReactNode } from 'react';

import Link from '@/app/components/SeitenLink';

import { farbeFuer } from '@/lib/farben';
import { kurzSatz } from '@/lib/handbuch';
import { localePath, type Locale } from '@/lib/i18n/config';
import { getProject, localizedProject, localizedStackItem, type Project } from '@/lib/projects';
import { appName, appRoute, paar, PLATTFORM_NAME, technik, type SagantaApp } from '@/lib/saganta-apps';
import { AppSymbol } from './AppSymbol';
import { Schaubild } from './Schaubild';

export function Werkkarte({ project, locale, gross = false, breit = false }: { project: Project; locale: Locale; gross?: boolean; breit?: boolean }) {
  const tx = localizedProject(project, locale);
  const farbe = farbeFuer(project.id);
  const quer = gross || breit;
  return (
    <Link
      href={localePath(locale, `/projekte/${project.id}`)}
      data-arbeit={project.id}
      className={`werkkarte group flex w-full rounded-2xl border border-border bg-bg-elev/60 p-3 transition-colors duration-300 hover:border-border-strong focus-visible:border-accent ${quer ? 'flex-col lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-6' : 'flex-col'}`}
      style={{ ['--karte' as string]: farbe }}
    >
      <Schaubild id={project.id} locale={locale} alt="" />
      <div className={`flex flex-1 flex-col px-2 pb-2 pt-5 ${quer ? 'lg:py-4 lg:pr-4' : ''}`}>
        <div className="flex items-center gap-2.5">
          <span aria-hidden className="h-2 w-2 rounded-full" style={{ backgroundColor: farbe }} />
          <h3 className={`text-text transition-colors group-hover:text-accent-bright ${gross ? 'font-display text-[2rem] leading-none' : 'text-[1.15rem] font-medium'}`}>
            {tx.title}
          </h3>
        </div>
        <p className={`mt-2.5 leading-[1.6] text-muted ${gross ? 'text-[1.02rem]' : 'text-[0.95rem]'}`}>{gross ? tx.description : kurzSatz(project.id, locale)}</p>
        {/* Der Pfeil bleibt neben den Begriffen, auch wenn sie am Handy umbrechen. */}
        <div className="mt-auto flex items-end gap-2 pt-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.stack.slice(0, 4).map((s) => (
              <span key={s} className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[0.68rem] text-muted-dim">
                {localizedStackItem(s, locale)}
              </span>
            ))}
          </div>
          <span aria-hidden className="ml-auto shrink-0 font-mono text-[0.8rem] text-muted-dim transition-transform group-hover:translate-x-1 group-hover:text-accent">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Erster Satz bis zum ersten Punkt mit Leerzeichen danach; ohne solchen Punkt der ganze Text. */
export function ersterSatz(text: string): string {
  const i = text.search(/[.!?]\s/);
  return i < 0 ? text : text.slice(0, i + 1);
}

/** Plattform-Symbole, Pfaddaten aus lucide (ISC-Lizenz, Copyright Lucide Contributors): globe, smartphone, monitor. */
const PLATTFORM_PFAD: Record<SagantaApp['plattformen'][number], ReactNode> = {
  web: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </>
  ),
  android: (
    <>
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </>
  ),
  linux: (
    <>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
    </>
  ),
};

export function AppKachel({ app, locale }: { app: SagantaApp; locale: Locale }) {
  const plattformen = app.plattformen.map((p) => paar(PLATTFORM_NAME[p], locale));
  // Zwei bis drei Techniken je Karte. Fuehrt die App keinen eigenen Stapel, gilt der ihrer Arbeit.
  const stapel = app.stack.length > 0 ? app.stack : ((app.arbeit ? getProject(app.arbeit)?.stack : undefined) ?? []);
  // Jede Android-App der Suite ist in Kotlin geschrieben, auch wo der Stapel der Arbeit es nicht nennt.
  const techniken = technik(app.plattformen.includes('android') && !stapel.includes('Kotlin') ? [...stapel, 'Kotlin'] : stapel);
  return (
    <Link
      href={localePath(locale, appRoute(app))}
      data-arbeit={app.arbeit ?? app.id}
      className="app-kachel group relative flex w-full flex-row items-start gap-3.5 overflow-hidden rounded-xl border border-border bg-bg-elev/70 p-3.5 transition-colors duration-300 hover:border-border-strong focus-visible:border-accent sm:p-4"
      style={{ ['--app' as string]: app.farbe }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-50"
        style={{ backgroundColor: app.farbe }}
      />
      <span
        aria-hidden
        className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border"
        style={{ color: app.farbe, borderColor: `${app.farbe}55`, backgroundColor: `${app.farbe}14` }}
      >
        <AppSymbol name={app.symbol} className="h-5 w-5" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-2">
          <span className="text-[1.02rem] font-medium text-text group-hover:text-accent-bright">{appName(app, locale)}</span>
          <span aria-hidden className="ml-auto flex shrink-0 items-center gap-1.5 text-muted-dim" title={plattformen.join(', ')}>
            {app.plattformen.map((p) => (
              <svg key={p} viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                {PLATTFORM_PFAD[p]}
              </svg>
            ))}
          </span>
        </span>
        <span className="mt-1 text-[0.84rem] leading-[1.45] text-muted">{ersterSatz(paar(app.satz, locale))}</span>
        {techniken.length > 0 ? (
          <span className="mt-2 flex flex-wrap gap-1.5">
            {techniken.map((t) => (
              <span key={t} className="rounded border border-border px-1.5 py-0.5 font-mono text-[0.68rem] leading-none text-muted">
                {t}
              </span>
            ))}
          </span>
        ) : null}
        <span className="sr-only">
          {locale === 'en' ? 'Platforms: ' : 'Plattformen: '}
          {plattformen.join(', ')}
        </span>
      </span>
    </Link>
  );
}
