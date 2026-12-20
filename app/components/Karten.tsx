import Link from '@/app/components/SeitenLink';

import { farbeFuer } from '@/lib/farben';
import { kurzSatz } from '@/lib/handbuch';
import { localePath, type Locale } from '@/lib/i18n/config';
import { localizedProject, localizedStackItem, type Project } from '@/lib/projects';
import { appName, appRoute, paar, PLATTFORM_NAME, type SagantaApp } from '@/lib/saganta-apps';
import { AppSymbol } from './AppSymbol';
import { Schaubild } from './Schaubild';

export function Werkkarte({ project, locale, gross = false }: { project: Project; locale: Locale; gross?: boolean }) {
  const tx = localizedProject(project, locale);
  const farbe = farbeFuer(project.id);
  return (
    <Link
      href={localePath(locale, `/projekte/${project.id}`)}
      data-arbeit={project.id}
      className={`werkkarte group flex w-full rounded-2xl border border-border bg-bg-elev/60 p-3 transition-colors duration-300 hover:border-border-strong focus-visible:border-accent ${gross ? 'flex-col lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-6' : 'flex-col'}`}
      style={{ ['--karte' as string]: farbe }}
    >
      <Schaubild id={project.id} locale={locale} alt="" />
      <div className={`flex flex-1 flex-col px-2 pb-2 pt-5 ${gross ? 'lg:py-4 lg:pr-4' : ''}`}>
        <div className="flex items-center gap-2.5">
          <span aria-hidden className="h-2 w-2 rounded-full" style={{ backgroundColor: farbe }} />
          <h3 className={`text-text transition-colors group-hover:text-accent-bright ${gross ? 'font-display text-[2rem] leading-none' : 'text-[1.15rem] font-medium'}`}>
            {tx.title}
          </h3>
        </div>
        <p className={`mt-2.5 leading-[1.6] text-muted ${gross ? 'text-[1.02rem]' : 'text-[0.95rem]'}`}>{gross ? tx.description : kurzSatz(project.id, locale)}</p>
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
          {project.stack.slice(0, 4).map((s) => (
            <span key={s} className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[0.68rem] text-muted-dim">
              {localizedStackItem(s, locale)}
            </span>
          ))}
          <span aria-hidden className="ml-auto font-mono text-[0.8rem] text-muted-dim transition-transform group-hover:translate-x-1 group-hover:text-accent">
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

export function AppKachel({ app, locale }: { app: SagantaApp; locale: Locale }) {
  // Am Handy eine Zeile (Symbol links, Name und Satz rechts, zwei Zeilen Text),
  // ab sm die Kachel. Neunzehn Kacheln zweispaltig waren bei 390 px rund acht
  // Bildschirmhöhen lang und brachen nach zwei Wörtern um.
  return (
    <Link
      href={localePath(locale, appRoute(app))}
      data-arbeit={app.arbeit ?? app.id}
      className="app-kachel group relative flex w-full flex-row items-start gap-3.5 overflow-hidden rounded-xl border border-border bg-bg-elev/70 p-3.5 transition-colors duration-300 hover:border-border-strong focus-visible:border-accent sm:flex-col sm:gap-0 sm:p-4"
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
      <span className="flex min-w-0 flex-col sm:contents">
        <span className="text-[1.02rem] font-medium text-text group-hover:text-accent-bright sm:mt-3.5">{appName(app, locale)}</span>
        {/* Am Handy nur der erste Satz, ganz: line-clamp schnitt mitten im Wort ab („Energie heu…“). */}
        <span className="mt-1 text-[0.84rem] leading-[1.45] text-muted sm:hidden">{ersterSatz(paar(app.satz, locale))}</span>
        <span className="hidden text-[0.84rem] text-muted sm:mt-1.5 sm:block sm:leading-[1.5]">{paar(app.satz, locale)}</span>
      </span>
      <span className="mt-auto hidden flex-wrap gap-1 pt-3.5 sm:flex">
        {app.plattformen.map((p) => (
          <span key={p} className="rounded border border-border px-1.5 py-px font-mono text-[0.62rem] uppercase tracking-[0.08em] text-muted-dim">
            {paar(PLATTFORM_NAME[p], locale)}
          </span>
        ))}
      </span>
    </Link>
  );
}
