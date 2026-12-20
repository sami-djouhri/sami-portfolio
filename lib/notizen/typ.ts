
export interface Paar {
  de: string;
  en: string;
}

/**
 * `falle`: ein Verhalten, das still scheitert, mit Prüfweg.
 * `entscheidung`: warum etwas so gebaut ist, mit dem, was dagegen sprach.
 * `nachbericht`: ein Ausfall oder Fehler, Ablauf und Ursache.
 */
export type Art = 'falle' | 'entscheidung' | 'nachbericht';

export type Block =
  | { typ: 'titel'; text: Paar }
  | { typ: 'absatz'; text: Paar }
  | { typ: 'liste'; punkte: Paar[] }
  /** Code bleibt in beiden Sprachen gleich; Kommentare darin englisch halten. */
  | { typ: 'code'; code: string };

export interface Notiz {
  /** ASCII, Umlaute in Routen-Parametern brechen den statischen Export (Projektregel). */
  slug: string;
  /** ISO-Datum des Befunds (JJJJ-MM-TT), nicht des Schreibens. */
  datum: string;
  art: Art;
  /** Ohne Backticks: im Titel (Seite, Feed, Liste) werden sie nicht zu Code, sondern stehen wörtlich da. */
  titel: Paar;
  /** Ein bis zwei Sätze, stehen in der Liste, im Feed und als Beschreibung. */
  kurz: Paar;
  /** Sprachneutrale Fachbegriffe (Werkzeugnamen), klein geschrieben. */
  schlagworte: string[];
  bloecke: Block[];
}

/** Aufgelöste Fassung für eine Sprache, so lesen sie die Seiten. */
export interface NotizText {
  slug: string;
  datum: string;
  art: Art;
  titel: string;
  kurz: string;
  schlagworte: string[];
  bloecke: (
    | { typ: 'titel'; text: string }
    | { typ: 'absatz'; text: string }
    | { typ: 'liste'; punkte: string[] }
    | { typ: 'code'; code: string }
  )[];
}
