export type CvSprache = 'de' | 'en';
export type CvVariant = 'voll' | 'kompakt';

export interface CvDatei {
  /** Dateiname unter `/cv/`, zugleich der Routenparameter. */
  datei: string;
  sprache: CvSprache;
  variante: CvVariant;
  /** Name beim Herunterladen, wie ihn die alte Route vergab. */
  downloadName: string;
}

export const CV_DATEIEN: readonly CvDatei[] = [
  { datei: 'de.pdf', sprache: 'de', variante: 'voll', downloadName: 'Lebenslauf-Sami-Djouhri.pdf' },
  { datei: 'de-kompakt.pdf', sprache: 'de', variante: 'kompakt', downloadName: 'Lebenslauf-Kompakt-Sami-Djouhri.pdf' },
  { datei: 'en.pdf', sprache: 'en', variante: 'voll', downloadName: 'Resume-Sami-Djouhri.pdf' },
  { datei: 'en-kompakt.pdf', sprache: 'en', variante: 'kompakt', downloadName: 'Resume-1page-Sami-Djouhri.pdf' },
];

/** Adresse der PDF-Fassung. */
export function cvPdfPfad(sprache: CvSprache, variante: CvVariant = 'voll'): string {
  const d = CV_DATEIEN.find((x) => x.sprache === sprache && x.variante === variante);
  return `/cv/${d ? d.datei : 'de.pdf'}`;
}
