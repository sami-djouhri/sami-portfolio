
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
    zahl: '3',
    einheit_de: 'Oberflächen, ein Konto',
    einheit_en: 'surfaces, one account',
    gemessen: '2026-11-29',
    wie: 'Browser (SvelteKit-Apps), Android und Linux (app-*-android und app-*-desktop im App-Repo); alle melden sich am selben Anmelde-Dienst an. Architekturgroesse, aendert sich nicht mit der Zahl der Apps.',
  },
  homelab: {
    zahl: '15',
    einheit_de: 'Minuten zwischen zwei Abgleichen',
    einheit_en: 'minutes between two checks',
    gemessen: '2026-11-29',
    wie: 'Timer des Soll-Ist-Abgleichs, OnUnitActiveSec=15min.',
  },
  lernen: {
    zahl: '6',
    einheit_de: 'Lernbereiche in einer App',
    einheit_en: 'learning areas in one app',
    gemessen: '2026-11-13',
    wie: 'Bereiche der obersten Ebene in Lernstufe (Umstieg 07.11.: sechs Apps zu einer).',
  },
  'homelab-app': {
    zahl: '3',
    einheit_de: 'Arten von Freigaben in einer Liste',
    einheit_en: 'kinds of approval in one list',
    gemessen: '2026-11-29',
    wie: 'Router im App-Gateway: Deploy nach Unterschrift, Befehls-Freigabe, Neustart-Vorschlaege der Selbstheilung; in der App ein gemeinsamer Freigaben-Bildschirm.',
  },
  kalender: {
    zahl: '3',
    einheit_de: 'Ebenen in der Schnittstelle',
    einheit_en: 'levels in the interface',
    gemessen: '2026-11-29',
    wie: 'Schnittstellen-Vertrag des Kalenders: Ebene 1 eingefroren fuer das Haus, Ebene 2 Integrationen mit eigenem Geheimnis, Ebene 3 Kontopfad ueber die Zwischenschicht.',
  },
  wissen: {
    zahl: '3',
    einheit_de: 'Routen für einen neuen Vault',
    einheit_en: 'routes for a new vault',
    gemessen: '2026-11-29',
    wie: 'Einheitliche Schnittstelle eines Vaults: suchen, Eintrag holen, Stand melden; Anschluss in der Wissenssuche ueber eine Zeile Konfiguration.',
  },
  'lokale-ki': {
    zahl: '4',
    einheit_de: 'Stufen in der längsten Ersatzkette',
    einheit_en: 'steps in the longest fallback chain',
    gemessen: '2026-11-29',
    wie: 'Ersatzketten in der Gateway-Konfiguration (fallbacks), laengste Kette mit drei Ersatzgliedern; gleich der laufenden Datei.',
  },
  'news-engine': {
    // Ebenfalls statt Zeilen Code.
    zahl: '56',
    einheit_de: 'Quellen in einer Engine',
    einheit_en: 'feeds in one engine',
    gemessen: '2026-11-13',
    wie: 'Tabelle feed der Live-Datenbank: 56 aktive von 62 eingetragenen.',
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
    gemessen: '2026-11-30',
    wie: 'Zwei Auslieferungen desselben Images, eine davon oeffentlich erreichbar (2026-11-30: meisterminze-cms laeuft, trink-tee-cms startet bei Abruf ueber den Wecker).',
  },
  'ressourcen-arbiter': {
    zahl: '9',
    einheit_de: 'Spielserver im Regler',
    einheit_en: 'game servers in the controller',
    gemessen: '2026-11-14',
    wie: 'Registry des Reglers gezaehlt: 9 Rollen, angemeldeter Bedarf zusammen 23.800 MB auf 16 GB; dazu eine Windows-Testumgebung auf einem zweiten Wirt.',
  },
};

export interface OhneGroesse {
  grund_de: string;
  grund_en: string;
  /** Nicht sichtbar. Fuer den, der die Zahl spaeter „nachtragen" will. */
  warum: string;
}

export const OHNE_GROESSE: Record<string, OhneGroesse> = {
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
