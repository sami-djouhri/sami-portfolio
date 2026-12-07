
/** Obergrenze in Zeichen. Etwas unter dem, was Suchmaschinen zeigen. */
export const BESCHREIBUNG_MAX = 155;

/**
 * Kürzt einen Beschreibungstext auf eine Länge, die auch ankommt.
 *
 * Geschnitten wird an der letzten Wortgrenze davor, nicht mitten im Wort, und
 * ein vorhandenes Satzende innerhalb der letzten Viertelstrecke gewinnt gegen
 * die Wortgrenze: ein abgeschlossener Satz liest sich besser als ein Fragment
 * mit Auslassungszeichen. Passt der Text ohnehin, bleibt er unangetastet, und
 * dann steht auch kein Auslassungszeichen dahinter.
 */
export function kurzbeschreibung(text: string, max: number = BESCHREIBUNG_MAX): string {
  const eine_zeile = text.replace(/\s+/g, ' ').trim();
  if (eine_zeile.length <= max) return eine_zeile;

  const ausschnitt = eine_zeile.slice(0, max);

  // Ein Satzende im letzten Viertel: dort sauber abschließen.
  const satzende = Math.max(
    ausschnitt.lastIndexOf('. '),
    ausschnitt.lastIndexOf('! '),
    ausschnitt.lastIndexOf('? '),
  );
  if (satzende >= max * 0.75) return ausschnitt.slice(0, satzende + 1);

  const wortgrenze = ausschnitt.lastIndexOf(' ');
  const gekuerzt = wortgrenze > 0 ? ausschnitt.slice(0, wortgrenze) : ausschnitt;
  return `${gekuerzt.replace(/[,;:.\s]+$/, '')}…`;
}
