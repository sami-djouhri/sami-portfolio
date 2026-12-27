import { breite, F, Fenster, R, s, T, type AnsichtProps } from './kit';

/**
 * Tagebuch: die Schreibfläche eines Tages mit erfundenem, harmlosem Text,
 * rechts der Tag aus dem Kalender als Erinnerung und die Skalen für
 * Stimmung, Energie und Schlaf, unten die Jahresleiste mit den beschriebenen
 * Tagen. Oben der Hinweis, dass im Browser verschlüsselt wird.
 */
const FARBE = '#f178c8';

type Paar = [string, string];

const TEXT: Paar[] = [
  ['Morgens Nebel über dem Feld, gegen Mittag kam die Sonne durch.', 'Fog over the field in the morning, the sun came out around noon.'],
  ['Mit Jonas den Schuppen aufgeräumt und die alte Laterne gefunden.', 'Cleared out the shed with Jonas and found the old lantern.'],
  ['Sie funktioniert noch, nur das Glas hat einen Sprung.', 'It still works, only the glass has a crack.'],
  ['Nachmittags eine Stunde gelesen, dann Linsensuppe gekocht.', 'Read for an hour in the afternoon, then made lentil soup.'],
  ['Morgen früh zur Werkstatt, danach den Gartenplan weiter.', 'Garage tomorrow morning, then more of the garden plan.'],
  ['Früh ins Bett.', 'Early to bed.'],
];

const SKALEN: { name: Paar; wert: number; farbe: string }[] = [
  { name: ['Stimmung', 'Mood'], wert: 4, farbe: FARBE },
  { name: ['Energie', 'Energy'], wert: 3, farbe: F.erfolg },
  { name: ['Schlaf', 'Sleep'], wert: 4, farbe: F.blau },
];

const MONATE = { de: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
const MONATSTAGE = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const HEUTE = 342; // 8. Dezember, Tag 342 im Jahr (ab 0)

/** Feste Pseudo-Zufallsfolge, damit Server und Browser dasselbe zeichnen. */
function beschrieben(): boolean[] {
  let z = 7;
  return Array.from({ length: 365 }, (_, i) => {
    z = (z * 16807) % 2147483647;
    return i <= HEUTE && z / 2147483647 < (i > 300 ? 0.8 : 0.55);
  });
}

function Schloss({ x, y, farbe }: { x: number; y: number; farbe: string }) {
  return (
    <g>
      <path d={`M${x + 2} ${y + 5} v-2 a3 3 0 0 1 6 0 v2`} fill="none" stroke={farbe} strokeWidth={1.2} />
      <rect x={x} y={y + 5} width={10} height={7} rx={1.5} fill={farbe} />
    </g>
  );
}

export default function Tagebuch({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  const tage = beschrieben();
  const monate = en ? MONATE.en : MONATE.de;
  const lx = 16;
  const lb = 608;
  const proTag = lb / 365;
  const schloss = s(en, 'im Browser verschlüsselt', 'encrypted in the browser');
  const sb = breite(schloss, 9) + 30;
  return (
    <Fenster
      titel={s(en, 'Tagebuch', 'Journal')}
      farbe={FARBE}
      label={s(
        en,
        'Tagebuch mit der Schreibfläche eines Tages, Skalen für Stimmung, Energie und Schlaf und einer Jahresleiste, erfundener Text',
        'Journal with the writing surface of one day, scales for mood, energy and sleep and a year strip, invented text',
      )}
    >
      {/* Tag blättern */}
      <path d="M24 74 l-5 5 l5 5" fill="none" stroke={F.leise} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <T x={36} y={84} g={13} w={500}>
        {s(en, 'Dienstag, 8. Dezember', 'Tuesday, 8 December')}
      </T>
      <path
        d={`M${44 + breite(s(en, 'Dienstag, 8. Dezember', 'Tuesday, 8 December'), 13)} 74 l5 5 l-5 5`}
        fill="none"
        stroke={F.leise}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <R x={624 - sb} y={70} b={sb} h={20} r={10} f={FARBE} deckung={0.14} />
      <Schloss x={624 - sb + 9} y={73} farbe={FARBE} />
      <T x={624 - sb + 24} y={83.5} g={9} f={FARBE} w={500}>
        {schloss}
      </T>

      {/* Schreibfläche */}
      <R x={16} y={98} b={420} h={226} r={10} f={F.flaeche} rand={F.linie} />
      {TEXT.map((z, i) => (
        <T key={z[0]} x={30} y={124 + i * 21} g={11} f={F.text}>
          {w(z)}
        </T>
      ))}
      <rect x={30 + breite(w(TEXT[TEXT.length - 1] ?? ['', '']), 11) * 0.88 + 3} y={113 + (TEXT.length - 1) * 21} width={1.5} height={14} fill={FARBE} />
      <line x1={30} x2={422} y1={296} y2={296} stroke={F.linie} />
      <T x={30} y={313} g={8.5} f={F.dim}>
        {s(en, '48 Wörter · gespeichert', '56 words · saved')}
      </T>
      <T x={422} y={313} g={8.5} f={F.dim} anker="end">
        {s(en, 'Suche im Jahr', 'Search the year')}
      </T>

      {/* Neben dem Tag */}
      <R x={448} y={98} b={176} h={78} r={10} f={F.flaeche} rand={F.linie} />
      <T x={460} y={116} g={9.5} w={500}>
        {s(en, 'Aus dem Kalender', 'From the calendar')}
      </T>
      <T x={460} y={133} g={8.5} f={F.leise}>
        {s(en, 'Tagestyp: Frei', 'Day type: free')}
      </T>
      <T x={460} y={148} g={8.5} f={F.leise}>
        {s(en, '14:00 Schuppen aufräumen', '2 pm clear out the shed')}
      </T>
      <T x={460} y={166} g={8} f={F.dim}>
        {s(en, 'nur Erinnerung, nicht gespeichert', 'reminder only, not stored')}
      </T>

      {/* Skalen */}
      <R x={448} y={184} b={176} h={140} r={10} f={F.flaeche} rand={F.linie} />
      {SKALEN.map((k, i) => {
        const y = 204 + i * 40;
        return (
          <g key={k.name[0]}>
            <T x={460} y={y} g={9} f={F.leise}>
              {w(k.name)}
            </T>
            <T x={612} y={y} g={8.5} f={F.dim} anker="end" art="mono">
              {`${k.wert} / 5`}
            </T>
            {[1, 2, 3, 4, 5].map((n) => (
              <rect
                key={n}
                x={460 + (n - 1) * 31}
                y={y + 8}
                width={27}
                height={10}
                rx={5}
                fill={n <= k.wert ? k.farbe : F.flaeche2}
                fillOpacity={n <= k.wert ? 0.75 : 1}
              />
            ))}
          </g>
        );
      })}

      {/* Jahresleiste */}
      <T x={16} y={344} g={9} f={F.leise} w={500}>
        {s(en, 'Jahr 2026', 'Year 2026')}
      </T>
      <T x={624} y={344} g={8.5} f={F.dim} anker="end">
        {s(en, `${tage.filter(Boolean).length} Tage beschrieben`, `${tage.filter(Boolean).length} days written`)}
      </T>
      <rect x={lx} y={350} width={lb} height={18} rx={4} fill={F.flaeche} />
      {tage.map((an, i) =>
        an ? <rect key={i} x={lx + i * proTag} y={352} width={Math.max(1, proTag - 0.4)} height={14} fill={FARBE} opacity={i === HEUTE ? 1 : 0.55} /> : null,
      )}
      <rect x={lx + HEUTE * proTag - 1} y={348} width={proTag + 2} height={22} rx={1} fill="none" stroke={F.text} strokeWidth={1} />
      {MONATSTAGE.map((_, m) => {
        const x = lx + MONATSTAGE.slice(0, m).reduce((a, b) => a + b, 0) * proTag;
        return (
          <T key={m} x={x + 2} y={382} g={8} f={F.dim}>
            {monate[m]}
          </T>
        );
      })}
    </Fenster>
  );
}
