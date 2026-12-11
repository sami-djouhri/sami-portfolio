import type { Notiz } from './typ';

export const gatusObergrenzeOhneAntwort: Notiz = {
  slug: 'gatus-obergrenze-ohne-antwort',
  datum: '2026-10-16',
  art: 'falle',
  schlagworte: ['gatus', 'monitoring', 'dns'],
  titel: {
    de: 'Gatus meldet grün, obwohl keine Antwort kam',
    en: 'Gatus reports green although no response arrived',
  },
  kurz: {
    de: 'Die Bedingung `[STATUS] < 500` ist erfüllt, wenn der Name nicht auflöst. Der Status ist dann 0, und 0 liegt unter jeder Obergrenze.',
    en: 'The condition `[STATUS] < 500` holds when the name does not resolve. The status is then 0, and 0 is below any upper limit.',
  },
  bloecke: [
    { typ: 'titel', text: { de: 'Der Befund', en: 'What was found' } },
    {
      typ: 'absatz',
      text: {
        de: 'Der Wächter außer Haus meldete alle Ziele als erreichbar. Mehrere davon konnte er gar nicht auflösen, zwei Namen waren schon gelöscht. In den Rohergebnissen stand `success=true` neben einem gefüllten Feld `errors`.',
        en: 'The monitor outside the house reported every target as reachable. It could not resolve several of them at all, and two of the names had already been deleted. The raw results showed `success=true` next to a filled `errors` field.',
      },
    },
    {
      typ: 'code',
      code: 'success=true  errors=1\n  errors: lookup <name>: no such host\n  conditionResults: [{"[STATUS] < 500": true}]   # 0 < 500',
    },
    {
      typ: 'absatz',
      text: {
        de: 'Bei einem DNS- oder Verbindungsfehler setzt Gatus den Status auf 0. Eine Bedingung, die nur eine Obergrenze prüft, ist damit erfüllt. Über dreißig Tage gab es tausende grüne Läufe für gelöschte Namen.',
        en: 'On a DNS or connection error, Gatus sets the status to 0. A condition that only checks an upper limit is then met. Over thirty days there were thousands of green runs for deleted names.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Ein toter Server hinter Cloudflare fällt trotzdem auf, weil Cloudflare dann einen Fehler 5xx schickt. Blind ist der Wächter nur, wenn gar keine Antwort kommt, etwa bei einem gelöschten DNS-Eintrag.',
        en: 'A dead server behind Cloudflare is still noticed, because Cloudflare then sends a 5xx error. The monitor is only blind when no response arrives at all, for example after a DNS record was deleted.',
      },
    },
    { typ: 'titel', text: { de: 'Abhilfe', en: 'Fix' } },
    {
      typ: 'absatz',
      text: {
        de: 'Jeder Endpunkt bekommt `[CONNECTED] == true` als erste Bedingung. Eine Prüfung auf das Ablaufdatum des Zertifikats belegt die Verbindung ebenfalls, deshalb waren die Endpunkte mit `[CERTIFICATE_EXPIRATION]` nicht betroffen.',
        en: 'Every endpoint gets `[CONNECTED] == true` as its first condition. A check on the certificate expiry also proves the connection, which is why the endpoints with `[CERTIFICATE_EXPIRATION]` were not affected.',
      },
    },
    {
      typ: 'code',
      code: 'conditions:\n  - "[CONNECTED] == true"\n  - "[STATUS] < 500"',
    },
    { typ: 'titel', text: { de: 'Prüfen', en: 'How to check' } },
    {
      typ: 'liste',
      punkte: [
        {
          de: 'Einen Wegwerf-Endpunkt auf eine Adresse unter `.invalid` legen, ohne Alarm. Er muss rot werden.',
          en: 'Add a throwaway endpoint pointing at an address under `.invalid`, without alerting. It has to turn red.',
        },
        {
          de: 'Danach den Endpunkt wieder entfernen.',
          en: 'Remove the endpoint again afterwards.',
        },
        {
          de: 'Dieselbe Frage bei jeder anderen Prüfung stellen, die nur eine Obergrenze kennt: was passiert, wenn der Messwert 0 ist?',
          en: 'Ask the same question of every other check that only knows an upper limit: what happens when the measured value is 0?',
        },
      ],
    },
  ],
};
