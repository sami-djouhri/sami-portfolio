/**
 * Verzeichnis und Resolver der Notizen. Eine neue Notiz: Datei neben dieser
 * anlegen und unten in `ALLE` eintragen. Die Reihenfolge dort ist egal, die
 * Seiten sortieren nach Datum.
 *
 * Die Prüfung unten läuft beim Laden des Moduls, also in jedem Bau. Eine
 * Notiz mit leerer oder gleicher Sprachhälfte, doppeltem Slug oder kaputtem
 * Datum bricht den Bau ab, statt still eine halbe Seite auszuliefern.
 */
import type { Locale } from '../i18n/config';
import type { Art, Block, Notiz, NotizText, Paar } from './typ';

import { bashSchleifeRueckgabewert } from './bash-schleife-rueckgabewert';
import { denkTokensLeereAntwort } from './denk-tokens-leere-antwort';
import { dockerUserCtorigdstport } from './docker-user-ctorigdstport';
import { gatusObergrenzeOhneAntwort } from './gatus-obergrenze-ohne-antwort';
import { healthcheckHostMode } from './healthcheck-host-mode';
import { nginxRewriteGruppe } from './nginx-rewrite-gruppe';
import { seiteAlsDateien } from './seite-als-dateien';
import { sshdErsterWert } from './sshd-erster-wert';
import { tunnelSchluesselRestrict } from './tunnel-schluessel-restrict';

const ALLE: Notiz[] = [
  dockerUserCtorigdstport,
  sshdErsterWert,
  tunnelSchluesselRestrict,
  seiteAlsDateien,
  healthcheckHostMode,
  gatusObergrenzeOhneAntwort,
  denkTokensLeereAntwort,
  nginxRewriteGruppe,
  bashSchleifeRueckgabewert,
];

export const ART_NAME: Record<Art, Paar> = {
  falle: { de: 'Falle', en: 'Pitfall' },
  entscheidung: { de: 'Entscheidung', en: 'Decision' },
  nachbericht: { de: 'Nachbericht', en: 'Postmortem' },
};

/** Lange und mittlere Striche (U+2014, U+2013), Regel: nirgends. */
const GEDANKENSTRICH = /[\u2013\u2014]/;

function paareVon(n: Notiz): Paar[] {
  const raus: Paar[] = [n.titel, n.kurz];
  for (const b of n.bloecke) {
    if (b.typ === 'titel' || b.typ === 'absatz') raus.push(b.text);
    else if (b.typ === 'liste') raus.push(...b.punkte);
  }
  return raus;
}

function pruefen(liste: Notiz[]): void {
  const fehler: string[] = [];
  const slugs = new Set<string>();
  for (const n of liste) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n.slug)) fehler.push(`${n.slug}: Slug nicht ASCII-klein`);
    if (slugs.has(n.slug)) fehler.push(`${n.slug}: Slug doppelt`);
    slugs.add(n.slug);
    const d = new Date(`${n.datum}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(n.datum) || Number.isNaN(d.getTime())) {
      fehler.push(`${n.slug}: Datum ${n.datum} ungültig`);
    }
    if (n.bloecke.length === 0) fehler.push(`${n.slug}: keine Blöcke`);
    for (const p of paareVon(n)) {
      if (!p.de.trim() || !p.en.trim()) fehler.push(`${n.slug}: leere Hälfte bei „${p.de || p.en}“`);
      else if (p.de === p.en) fehler.push(`${n.slug}: de gleich en bei „${p.de}“`);
      if (GEDANKENSTRICH.test(p.de + p.en)) fehler.push(`${n.slug}: Gedankenstrich in „${p.de}“`);
    }
    for (const b of n.bloecke) {
      if (b.typ === 'code' && GEDANKENSTRICH.test(b.code)) fehler.push(`${n.slug}: Gedankenstrich im Code`);
    }
  }
  if (fehler.length) throw new Error(`Notizen ungültig:\n  ${fehler.join('\n  ')}`);
}

pruefen(ALLE);

/** Neueste zuerst; bei gleichem Datum nach Slug, damit die Reihenfolge stabil ist. */
const SORTIERT = [...ALLE].sort((a, b) =>
  a.datum === b.datum ? a.slug.localeCompare(b.slug) : b.datum.localeCompare(a.datum),
);

function aufloesen(n: Notiz, locale: Locale): NotizText {
  const w = (p: Paar) => p[locale];
  return {
    slug: n.slug,
    datum: n.datum,
    art: n.art,
    titel: w(n.titel),
    kurz: w(n.kurz),
    schlagworte: n.schlagworte,
    bloecke: n.bloecke.map((b: Block) => {
      if (b.typ === 'code') return b;
      if (b.typ === 'liste') return { typ: 'liste' as const, punkte: b.punkte.map(w) };
      return { typ: b.typ, text: w(b.text) };
    }),
  };
}

export function getNotizen(locale: Locale): NotizText[] {
  return SORTIERT.map((n) => aufloesen(n, locale));
}

export function getNotiz(slug: string, locale: Locale): NotizText | undefined {
  const n = SORTIERT.find((x) => x.slug === slug);
  return n ? aufloesen(n, locale) : undefined;
}

export function getNotizSlugs(): string[] {
  return SORTIERT.map((n) => n.slug);
}

/** Für Stellen ohne Auszeichnung (Liste, Feed, Metadaten): Backticks fallen weg. */
export function ohneCode(text: string): string {
  return text.replaceAll('`', '');
}

export function artName(art: Art, locale: Locale): string {
  return ART_NAME[art][locale];
}

/** Datum für Menschen: „16. September 2026“ bzw. „16 September 2026“. */
export function datumLang(iso: string, locale: Locale): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale === 'en' ? 'en-GB' : 'de-DE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
