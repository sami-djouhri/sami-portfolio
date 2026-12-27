/**
 * Verzeichnis des Umfangs je Arbeit (siehe `typ.ts`). Eine neue Datei neben
 * dieser anlegen und unten in `ALLE` eintragen.
 *
 * Die Prüfung läuft beim Laden des Moduls, also in jedem Bau: leere oder
 * gleiche Sprachhälfte, Gedankenstrich, doppelte Kennung, ein leerer
 * Bereich oder ein Verweis auf eine Arbeit, die es nicht gibt, brechen den
 * Bau ab.
 */
import type { Locale } from '../i18n/config';
import { PROJECTS } from '../projects';
import type { Bereich, Paar, Umfang } from './typ';

import { umfang as aufgaben } from './aufgaben';
import { umfang as bibliothek } from './bibliothek';
import { umfang as cmsBaukasten } from './cms-baukasten';
import { umfang as einkaufsliste } from './einkaufsliste';
import { umfang as finanzen } from './finanzen';
import { umfang as fitness } from './fitness';
import { umfang as gartiko } from './gartiko';
import { umfang as homelab } from './homelab';
import { umfang as tardis } from './tardis';
import { umfang as kalender } from './kalender';
import { umfang as karten } from './karten';
import { umfang as kontakte } from './kontakte';
import { umfang as lager } from './lager';
import { umfang as lernen } from './lernen';
import { umfang as lokaleKi } from './lokale-ki';
import { umfang as mealprep } from './mealprep';
import { umfang as medien } from './medien';
import { umfang as news } from './news';
import { umfang as notizen } from './notizen';
import { umfang as post } from './post';
import { umfang as projectdeck } from './projectdeck';
import { umfang as ressourcenArbiter } from './ressourcen-arbiter';
import { umfang as saganta } from './saganta';
import { umfang as schach } from './schach';
import { umfang as stagefall } from './stagefall';
import { umfang as tagebuch } from './tagebuch';
import { umfang as wissen } from './wissen';

const ALLE: Umfang[] = [
  aufgaben,
  bibliothek,
  cmsBaukasten,
  einkaufsliste,
  finanzen,
  fitness,
  gartiko,
  homelab,
  tardis,
  kalender,
  karten,
  kontakte,
  lager,
  lernen,
  lokaleKi,
  mealprep,
  medien,
  news,
  notizen,
  post,
  projectdeck,
  ressourcenArbiter,
  saganta,
  schach,
  stagefall,
  tagebuch,
  wissen,
];

/** Lange und mittlere Striche (U+2014, U+2013), Regel: nirgends. */
const GEDANKENSTRICH = /[\u2013\u2014]/;

function pruefen(liste: Umfang[]): void {
  const fehler: string[] = [];
  const ids = new Set<string>();
  const arbeiten = new Set(PROJECTS.map((p) => p.id));
  for (const u of liste) {
    if (!arbeiten.has(u.id)) fehler.push(`${u.id}: keine Arbeit mit dieser Kennung`);
    if (ids.has(u.id)) fehler.push(`${u.id}: doppelt`);
    ids.add(u.id);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(u.stand)) fehler.push(`${u.id}: Stand ${u.stand} ungültig`);
    if (u.bereiche.length === 0) fehler.push(`${u.id}: keine Bereiche`);
    for (const b of u.bereiche) {
      if (b.arbeit && !arbeiten.has(b.arbeit)) fehler.push(`${u.id}: Bereich „${b.titel.de}“ verweist auf unbekannte Arbeit ${b.arbeit}`);
      if (b.punkte.length === 0) fehler.push(`${u.id}: Bereich „${b.titel.de}“ ohne Punkte`);
      // Titel dürfen in beiden Sprachen gleich lauten (Gateway, Training).
      const paare: Paar[] = [b.titel, ...(b.satz ? [b.satz] : []), ...b.punkte];
      for (const p of paare) {
        if (!p.de.trim() || !p.en.trim()) fehler.push(`${u.id}: leere Hälfte bei „${p.de || p.en}“`);
        else if (p.de === p.en && p !== b.titel) fehler.push(`${u.id}: de gleich en bei „${p.de}“`);
        if (GEDANKENSTRICH.test(p.de + p.en)) fehler.push(`${u.id}: Gedankenstrich in „${p.de}“`);
      }
    }
  }
  if (fehler.length) throw new Error(`Umfang ungültig:\n  ${fehler.join('\n  ')}`);
}

pruefen(ALLE);

const NACH_ID = new Map(ALLE.map((u) => [u.id, u]));

export interface BereichText {
  titel: string;
  satz?: string;
  punkte: string[];
  arbeit?: string;
}

export function getUmfang(id: string, locale: Locale): BereichText[] | null {
  const u = NACH_ID.get(id);
  if (!u) return null;
  return u.bereiche.map((b: Bereich) => ({
    titel: b.titel[locale],
    satz: b.satz?.[locale],
    punkte: b.punkte.map((p) => p[locale]),
    arbeit: b.arbeit,
  }));
}
