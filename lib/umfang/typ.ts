export interface Paar {
  de: string;
  en: string;
}

export interface Bereich {
  /** Kurzer Titel des Bereichs, zwei bis vier Wörter. */
  titel: Paar;
  /** Optional ein Satz, was der Bereich als Ganzes ist. */
  satz?: Paar;
  punkte: Paar[];
  /**
   * Kennung einer Arbeit (Saganta-App oder Eintrag in lib/projects.ts), wenn
   * dieser Bereich eine eigene Seite hat. Der Titel verlinkt dann dorthin.
   */
  arbeit?: string;
}

export interface Umfang {
  /** Kennung der Arbeit wie in lib/projects.ts. */
  id: string;
  /** Tag der Erhebung, JJJJ-MM-TT. */
  stand: string;
  bereiche: Bereich[];
}
