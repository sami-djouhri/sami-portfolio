import type { Locale } from './i18n/config';
import type { Project } from './projects';
import { getSagantaApp } from './saganta-apps';

export type Abschnitt = 1 | 8;

export const ABSCHNITT_NAME: Record<Abschnitt, { de: string; en: string }> = {
  1: { de: 'Anwendungen', en: 'Applications' },
  8: { de: 'Betrieb', en: 'Operations' },
};

export const ABSCHNITT_SATZ: Record<Abschnitt, { de: string; en: string }> = {
  1: { de: 'Was Menschen benutzen.', en: 'What people use.' },
  8: { de: 'Was das Haus am Laufen hält.', en: 'What keeps the house running.' },
};

export const KURZ_MAX = 150;

export interface Handbuchzeile {
  abschnitt: Abschnitt;
  kurz: { de: string; en: string };
}

export const HANDBUCH: Record<string, Handbuchzeile> = {
  saganta: {
    abschnitt: 1,
    kurz: {
      de: 'Meine private Suite für den Alltag: eigene Apps von Kalender bis Karte, mit einem Konto, die sich gegenseitig die Daten reichen.',
      en: 'My private suite for everyday life: apps of my own from calendar to map, under one account, passing data to each other.',
    },
  },
  kalender: {
    abschnitt: 1,
    kurz: {
      de: 'Kalender mit Terminen, Gewohnheiten und Tagesplanung. Er legt den Tagestyp fest, nach dem sich Haus und Apps richten.',
      en: 'Calendar with appointments, habits and day planning. It sets the day type that the house and the apps follow.',
    },
  },
  lernen: {
    abschnitt: 1,
    kurz: {
      de: 'Eine Lern-App für Ausbildung, IT-Zertifikate, Schule, Führerschein, Allgemeinwissen und Botanik, mit Wiederholungen und Probeprüfungen.',
      en: 'One learning app for vocational training, IT certificates, school, driving licence, general knowledge and botany, with reviews and mock exams.',
    },
  },
  stagefall: {
    abschnitt: 1,
    kurz: {
      de: 'Ein Raketenspiel für Android und PC: Raketen aus Teilen bauen und durch das Sonnensystem in echter Größe fliegen, allein oder zu viert.',
      en: 'A rocket game for Android and PC: build rockets from parts and fly through the solar system at real size, alone or with up to four players.',
    },
  },
  gartiko: {
    abschnitt: 1,
    kurz: {
      de: 'Öffentliches Pflege-Portal für Pflanzen mit Bestand, Pflegephasen, Erinnerungen und Artenwissen, geteilt mit dem Gartiko-Bot in Discord.',
      en: 'Public plant care portal with your plants, care phases, reminders and species knowledge, shared with the Gartiko bot on Discord.',
    },
  },
  wissen: {
    abschnitt: 1,
    kurz: {
      de: 'Eine Suche über das Wissen im Haus, die mit belegten Sätzen antwortet. Sie reicht von Lexikon und Karte bis zu Büchern, Rezepten und Notizen.',
      en: 'A search across the knowledge at home that answers in sentences with sources. It reaches from encyclopedia and map to books, recipes and notes.',
    },
  },
  'cms-baukasten': {
    abschnitt: 1,
    kurz: {
      de: 'Ein eigenes, schlankes CMS für kleine Websites. Zwei Seiten laufen damit aus demselben Abbild.',
      en: 'A lean CMS of my own for small websites. Two sites run on it from the same image.',
    },
  },
  homelab: {
    abschnitt: 8,
    kurz: {
      de: 'Der Betrieb meiner Dienste auf mehreren Rechnern im Haus und zwei gemieteten Servern: Soll-Liste, Meldeweg, Sicherung und Rückspielprobe.',
      en: 'Running my services on several machines at home and two rented servers: target list, alert path, backups and restore drills.',
    },
  },
  'tardis': {
    abschnitt: 8,
    kurz: {
      de: 'Betriebsoberfläche für das Homelab im Browser und am Telefon: Dienste steuern ohne Shell, root-Schritte erst nach Unterschrift.',
      en: 'Operations console for the homelab in the browser and on the phone: control services without a shell, root steps only after a signature.',
    },
  },
  'ressourcen-arbiter': {
    abschnitt: 8,
    kurz: {
      de: 'Regler, der Spielserver und selten genutzte Web-Dienste nach gemessenem Speicher startet und bei Leerlauf wieder abschaltet.',
      en: 'Controller that starts game servers and rarely used web services by measured memory and shuts them down again when idle.',
    },
  },
  'lokale-ki': {
    abschnitt: 8,
    kurz: {
      de: 'Sprachmodelle, Spracherkennung und Stimme auf eigenen und gemieteten Rechnern hinter einem Gateway, im normalen Betrieb ohne KI-Anbieter.',
      en: 'Language models, speech recognition and a voice on my own and rented machines behind one gateway, with no AI provider in normal operation.',
    },
  },
};

/**
 * Die Apps von Saganta tragen ihren Satz in lib/saganta-apps.ts, nicht hier:
 * dort steht alles, was zu einer App gehoert, an einer Stelle. Sie stehen alle
 * im Abschnitt 1.
 */
export function getHandbuch(id: string): Handbuchzeile {
  const app = getSagantaApp(id);
  if (app && !app.arbeit) return { abschnitt: 1, kurz: app.kurz };
  const h = HANDBUCH[id];
  if (!h) throw new Error(`Handbuch: keine Zeile fuer die Arbeit "${id}" (lib/handbuch.ts)`);
  return h;
}

export function kurzSatz(id: string, locale: Locale): string {
  const h = getHandbuch(id);
  return locale === 'en' ? h.kurz.en : h.kurz.de;
}

/** `kalender(1)`: der Name einer Handbuchseite, wie er oben auf der Seite steht. */
export function manName(p: Project): string {
  return `${p.id}(${getHandbuch(p.id).abschnitt})`;
}

/**
 * Die Arbeiten eines Abschnitts in der Reihenfolge der Werkliste. Apps einer
 * Suite (`teilVon`) stehen nicht einzeln darin, sondern im Block der Suite.
 */
export function nachAbschnitt(projects: Project[]): { abschnitt: Abschnitt; projekte: Project[] }[] {
  return ([1, 8] as Abschnitt[])
    .map((a) => ({
      abschnitt: a,
      projekte: projects.filter((p) => !p.teilVon && getHandbuch(p.id).abschnitt === a),
    }))
    .filter((g) => g.projekte.length > 0);
}

/**
 * Siehe auch: Arbeiten, die mit dieser zusammenhaengen. Erst dieselbe Domaene,
 * dann geteilte Technik, hoechstens drei. Der Abschnitt steht dabei, damit ein
 * Leser sieht, ob er zu einer Anwendung oder in den Betrieb wechselt.
 */
export function sieheAuch(project: Project, all: Project[]): Project[] {
  return all
    .filter((p) => p.id !== project.id)
    .map((p) => {
      let score = 0;
      if (p.domain === project.domain) score += 4;
      for (const s of p.stack) if (project.stack.includes(s)) score += 1;
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.p.title.localeCompare(b.p.title))
    .slice(0, 3)
    .map((x) => x.p);
}
