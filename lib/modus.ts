export type Modus = 'bewerbung' | 'schaufenster' | 'wartung';

export const MODUS = 'schaufenster' as Modus;

/** Die Seite wirbt um eine Stelle. */
export const istBewerbung = MODUS === 'bewerbung';

/** Die Seite zeigt nur das Werk. */
export const istSchaufenster = MODUS === 'schaufenster';

/** Die Seite ist zu, mit Status 503. */
export const istWartung = MODUS === 'wartung';

export const DURCHLASS_PARAM = 'durchlass';

/** Cookie, das den Durchlass über die Folgeseiten hinweg hält. */
export const DURCHLASS_COOKIE = 'wartung_durchlass';
