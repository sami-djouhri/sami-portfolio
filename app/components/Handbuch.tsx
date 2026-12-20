import type { ReactNode } from 'react';

import { Prompt } from './Terminal';

export function Seitenkopf({
  path = '~',
  command,
  title,
  lead,
  children,
}: {
  path?: string;
  command: string;
  title: string;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header>
      <Prompt path={path} command={command} className="font-mono text-sm" />
      <h1 className="boot-anchor mt-4 font-display text-display-page text-text">{title}</h1>
      {lead ? <p className="mt-4 max-w-[62ch] text-[1.05rem] leading-[1.7] text-text/85">{lead}</p> : null}
      {children}
    </header>
  );
}

/**
 * Ein Abschnitt: Beschriftung am Rand, Inhalt rechts daneben, am Telefon
 * untereinander. Die Beschriftung ist eine Ueberschrift fuer Vorleseprogramme
 * und sieht aus wie die Marginalie einer man-Seite.
 */
export function Abschnitt({
  label,
  id,
  children,
  breit = false,
}: {
  label: string;
  id: string;
  children: ReactNode;
  /** Inhalt ohne die 66ch-Grenze, etwa fuer Formulare und Listen in zwei Spalten. */
  breit?: boolean;
}) {
  return (
    <section
      id={id}
      className="grid scroll-mt-24 gap-x-8 gap-y-2 border-b border-border/60 py-9 sm:grid-cols-[9rem_minmax(0,1fr)]"
    >
      <h2 className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-term sm:pt-1">{label}</h2>
      <div className={breit ? '' : 'max-w-[66ch]'}>{children}</div>
    </section>
  );
}

/** Eine Zeile in einer Liste mit Marker, wie die Funktionen einer Handbuchseite. */
export function Zeile({ children, leise = false }: { children: ReactNode; leise?: boolean }) {
  return (
    <li className={`grid grid-cols-[1rem_1fr] gap-x-2 leading-[1.6] ${leise ? 'text-muted' : 'text-text/85'}`}>
      <span aria-hidden className={`font-mono ${leise ? 'text-muted-dim' : 'text-term'}`}>
        ›
      </span>
      <span>{children}</span>
    </li>
  );
}
