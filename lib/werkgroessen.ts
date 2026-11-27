
import type { Locale } from './i18n/config';

export interface Werkgroesse {
  zahl: string;
  zahl_en?: string;
  /**
   * Wovon. Steht klein unter oder neben der Schaugroesse.
   *
   * Zwei flache Felder statt eines verschachtelten Objekts, und zwar wegen
   * des Stilpruefers: der liest sichtbaren Text an seinem Feldnamen. Ein
   * `einheit: { de, en }` haette ihn gezwungen, auf `de:` und `en:` zu passen,
   * und solche Namen stehen in anderen Dateien in ganz anderer Bedeutung.
   * Diese beiden Namen sind eindeutig und damit pruefbar.
   */
  einheit_de: string;
  einheit_en: string;
  /** Tag der Messung (ISO). Steht nicht auf der Seite, sondern belegt sie. */
  gemessen: string;
  wie: string;
}

export const WERKGROESSEN: Record<string, Werkgroesse> = {
  saganta: {
    zahl: '13',
    einheit_de: 'Apps in einer Suite',
    einheit_en: 'apps in one suite',
    gemessen: '2026-11-21',
    wie: 'App-Registry der Startflaeche (services/shell-api/app/registry.py) ohne die Startflaeche selbst und ohne die vier Hausdienste medien, wissen, bibliothek und karten. Am 01.11. waren es 10; seither kamen Kontakte, Einkaufsliste und Finanzen dazu. Eine private App aus derselben Registry zaehlt bewusst nicht mit.',
  },
  homelab: {
    zahl: '10',
    einheit_de: 'Wirte, jede Woche zurückgespielt',
    einheit_en: 'hosts, restored weekly',
    gemessen: '2026-11-08',
    wie: 'Soll-Liste der woechentlichen Rueckspielprobe, gezaehlt.',
  },
  lernen: {
    zahl: '6',
    einheit_de: 'Lernbereiche in einer App',
    einheit_en: 'learning areas in one app',
    gemessen: '2026-11-13',
    wie: 'Bereiche der obersten Ebene in Lernstufe (Umstieg 07.11.: sechs Apps zu einer).',
  },
  'homelab-app': {
    // Eine App fuehrt keine Menge, deshalb zaehlt hier, was sie sicher macht.
    // Das ist die Aussage der Arbeit: eine Fernbedienung, die Dienste stoppen
    // kann, darf nicht an einem einzigen Riegel haengen.
    zahl: '3',
    einheit_de: 'Schranken vor jedem Eingriff',
    einheit_en: 'gates before any action',
    gemessen: '2026-10-17',
    wie: 'Im Quelltext nachgesehen: nur ueber das eigene VPN erreichbar, Geraete-Paarung mit beidseitigem Zertifikat, Bestaetigung am Geraet vor der Aktion.',
  },
  'homelab-sentinel': {
    zahl: '96',
    einheit_de: 'Regeln im Event-Bus',
    einheit_en: 'rules in the event bus',
    gemessen: '2026-11-20',
    wie: 'Regeldatei des Event-Bus per YAML geladen und die Liste der Regeln gezaehlt; jede traegt Ruhezeit und Kanal. Vorher 12 Module des Discord-Bots, der am 2026-11-20 abgeloest wurde.',
  },
  marktwatch: {
    zahl: '14',
    einheit_de: 'Fehlerbilder hinterlegt',
    einheit_en: 'fault patterns on file',
    gemessen: '2026-10-17',
    wie: 'Zwei Tabellen im Quelltext (Fehlerprofile und Grundkosten), beide 14 Eintraege, Schluessel deckungsgleich.',
  },
  'offline-wissen': {
    zahl: '19,3 Mio.',
    zahl_en: '19.3 M',
    einheit_de: 'Adressen mit Hausnummer',
    einheit_en: 'addresses with house number',
    gemessen: '2026-10-17',
    wie: 'Zeilen der Hausnummern-Tabelle gezaehlt: 19.274.091, dazu 1.031.036 Strassen und 16.392 Orte.',
  },
  bibliothek: {
    zahl: '1.278',
    zahl_en: '1,278',
    einheit_de: 'Bücher im Regal',
    einheit_en: 'books on the shelf',
    gemessen: '2026-10-17',
    wie: 'Gesundheitsabfrage des laufenden Dienstes, Feld „aktive Ausgaben".',
  },
  'news-engine': {
    // Ebenfalls statt Zeilen Code.
    zahl: '56',
    einheit_de: 'Quellen in einer Engine',
    einheit_en: 'feeds in one engine',
    gemessen: '2026-11-13',
    wie: 'Tabelle feed der Live-Datenbank: 56 aktive von 62 eingetragenen.',
  },
  concierge: {
    zahl: '0,33 s',
    zahl_en: '0.33 s',
    einheit_de: 'je Sprachbefehl erkannt',
    einheit_en: 'per voice command recognised',
    gemessen: '2026-08-22',
    wie: 'Messung beim Wechsel des Erkennungsmodells, vorher 5,08 s. An diesem Tag nicht neu gemessen, sie steht so in der Fallstudie.',
  },
  'defense-in-depth': {
    zahl: '10',
    einheit_de: 'Prüfbereiche je Lauf',
    einheit_en: 'audit areas per run',
    gemessen: '2026-11-14',
    wie: 'Pruefmodule des Audit-Werkzeugs gezaehlt, ohne die Sammeldatei.',
  },
  'modell-vermittlung': {
    zahl: '15',
    einheit_de: 'Modelle unter einer Adresse',
    einheit_en: 'models behind one address',
    gemessen: '2026-11-15',
    wie: 'Modell-Liste der Vermittlung gezaehlt, 15 verschiedene Namen; gegen die laufende Konfiguration auf dem Vermittlungs-Wirt gegengeprueft.',
  },
  gartiko: {
    zahl: '101',
    einheit_de: 'Diagnosen im Pflanzen-Doktor',
    einheit_en: 'diagnoses in the plant doctor',
    gemessen: '2026-11-08',
    wie: 'Diagnose-Datei des Dienstes gezaehlt, dazu ein Entscheidungsbaum darueber.',
  },
  'cms-baukasten': {
    zahl: '2',
    einheit_de: 'Seiten aus einem Bauteil',
    einheit_en: 'sites from one build',
    gemessen: '2026-10-17',
    wie: 'Zwei Auslieferungen desselben Images, eine davon oeffentlich erreichbar.',
  },
  'edge-hosting': {
    zahl: '22',
    einheit_de: 'Container am Netz-Rand',
    einheit_en: 'containers at the edge',
    gemessen: '2026-11-21',
    wie: 'Containerliste des oeffentlichen Wirts: 22 laufend (die oeffentliche Statusseite ist am 21.11. entfallen), dazu zwei Mail-Domaenen und drei Postfaecher.',
  },
  'ressourcen-arbiter': {
    zahl: '9',
    einheit_de: 'Spielserver im Regler',
    einheit_en: 'game servers in the controller',
    gemessen: '2026-11-14',
    wie: 'Registry des Reglers gezaehlt: 9 Rollen, angemeldeter Bedarf zusammen 23.800 MB auf 16 GB; dazu eine Windows-Testumgebung auf einem zweiten Wirt.',
  },
  spielserver: {
    zahl: '7',
    einheit_de: 'Spiele, neun Server',
    einheit_en: 'games, nine servers',
    gemessen: '2026-11-08',
    wie: 'Registry gezaehlt: 7 verschiedene Spiele in 9 Serverrollen, eines davon dreifach mit verschiedenen Erweiterungssaetzen.',
  },
};

export interface OhneGroesse {
  grund_de: string;
  grund_en: string;
  /** Nicht sichtbar. Fuer den, der die Zahl spaeter „nachtragen" will. */
  warum: string;
}

export const OHNE_GROESSE: Record<string, OhneGroesse> = {
  'wissens-foederation': {
    grund_de: 'Keine Zahl. Es kommen weiter Quellen dazu, eine Zahl wäre bald falsch.',
    grund_en: 'No number. More sources keep being added, so a count would soon be wrong.',
    warum:
      'Entscheid 2026-11-08: keine Quellenzahl mehr auf der Seite. Bis dahin stand hier 7 (gemessen 2026-10-17); am 08.11. kam die Quelle orte dazu, weitere folgen.',
  },
};

export function getWerkgroesse(id: string, locale: Locale) {
  const g = WERKGROESSEN[id];
  if (!g) return null;
  const zahl = locale === 'en' ? (g.zahl_en ?? g.zahl) : g.zahl;
  return { zahl, einheit: locale === 'en' ? g.einheit_en : g.einheit_de };
}

/**
 * Der sichtbare Grund fuer eine fehlende Zahl, oder `null`.
 *
 * ⚠️ Eine Arbeit steht entweder in `WERKGROESSEN` oder in `OHNE_GROESSE`,
 * nie in beiden und nie in keinem. Das Gate `scripts/werkgroessen-pruefen.mjs`
 * haelt das, es laeuft ueber die Arbeiten statt ueber diese Tabellen.
 */
export function getOhneGroesse(id: string, locale: Locale): string | null {
  const o = OHNE_GROESSE[id];
  if (!o) return null;
  return locale === 'en' ? o.grund_en : o.grund_de;
}
