import { F, Haken, R, s, T, Telefon, TelefonReiter, type AnsichtProps } from './kit';

/**
 * Fitness am Telefon: laufendes Training Satz fuer Satz mit Pausenuhr, die
 * naechsten Uebungen und darunter das Volumen der Woche. Erfundene Werte.
 */
const FARBE = '#8fe3a0';

type Paar = [string, string];
const SAETZE: { kg: Paar; wdh: number; an: boolean; jetzt?: boolean }[] = [
  { kg: ['60', '60'], wdh: 8, an: true },
  { kg: ['62,5', '62.5'], wdh: 8, an: true },
  { kg: ['62,5', '62.5'], wdh: 7, an: false, jetzt: true },
  { kg: ['62,5', '62.5'], wdh: 7, an: false },
];
const NAECHSTE: { name: Paar; plan: string }[] = [
  { name: ['Rudern vorgebeugt', 'Bent-over row'], plan: '3 × 10' },
  { name: ['Schulterdrücken', 'Shoulder press'], plan: '3 × 10' },
];
/** Saetze je Tag dieser Woche, Mo bis So. */
const WOCHE = [14, 0, 16, 0, 12, 0, 0];

export default function Fitness({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  const umfang = 2 * Math.PI * 17;
  const tage = en ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['M', 'D', 'M', 'D', 'F', 'S', 'S'];
  return (
    <Telefon
      titel="Fitness"
      farbe={FARBE}
      label={s(
        en,
        'Fitness am Telefon: laufendes Training mit Sätzen, Pausenuhr und dem Volumen der Woche, erfundene Werte',
        'Fitness on the phone: a running workout with sets, rest timer and the volume of the week, invented values',
      )}
    >
      {/* Kopf des Trainings mit Pausenuhr */}
      <R x={24} y={94} b={252} h={54} r={10} f={F.flaeche} rand={F.linie} />
      <T x={36} y={114} g={12} w={500}>
        {s(en, 'Oberkörper A', 'Upper body A')}
      </T>
      <T x={36} y={130} g={8.5} f={F.dim}>
        {s(en, 'nach Plan · 38 min · Übung 1 von 3', 'by plan · 38 min · exercise 1 of 3')}
      </T>
      <circle cx={250} cy={121} r={17} fill="none" stroke={F.flaeche2} strokeWidth={4} />
      <circle
        cx={250}
        cy={121}
        r={17}
        fill="none"
        stroke={FARBE}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={`${umfang * 0.7} ${umfang}`}
        transform="rotate(-90 250 121)"
      />
      <T x={250} y={124.5} g={9} anker="middle" art="mono" w={500}>
        1:24
      </T>
      <T x={224} y={114} g={7.5} f={FARBE} anker="end">
        {s(en, 'Pause', 'Rest')}
      </T>

      {/* Aktuelle Uebung */}
      <R x={24} y={156} b={252} h={156} r={10} f={F.flaeche} rand={F.linie} />
      <T x={36} y={177} g={12} w={500}>
        {s(en, 'Bankdrücken', 'Bench press')}
      </T>
      <T x={264} y={177} g={8.5} f={F.dim} anker="end">
        {s(en, 'Rekord 70 kg', 'Record 70 kg')}
      </T>
      {[s(en, 'Satz', 'Set'), 'kg', s(en, 'Wdh.', 'Reps')].map((k, i) => (
        <T key={k} x={[36, 92, 150][i] ?? 36} y={196} g={8} f={F.dim} w={500}>
          {k.toUpperCase()}
        </T>
      ))}
      {SAETZE.map((z, i) => {
        const y = 204 + i * 26;
        return (
          <g key={i} opacity={!z.an && !z.jetzt ? 0.5 : 1}>
            {z.jetzt ? <R x={30} y={y} b={240} h={22} r={6} f={FARBE} deckung={0.12} /> : null}
            <T x={40} y={y + 15} g={10} f={F.leise} art="mono">
              {String(i + 1)}
            </T>
            <T x={92} y={y + 15} g={11} art="mono" w={500}>
              {w(z.kg)}
            </T>
            <T x={150} y={y + 15} g={11} art="mono" w={500}>
              {String(z.wdh)}
            </T>
            {z.jetzt ? (
              <T x={226} y={y + 15} g={8.5} f={FARBE} anker="end">
                {s(en, 'jetzt', 'now')}
              </T>
            ) : null}
            <Haken x={250} y={y + 5} an={z.an} farbe={FARBE} />
          </g>
        );
      })}

      {/* Naechste Uebungen */}
      <T x={30} y={330} g={9} f={F.dim} w={500}>
        {s(en, 'ALS NÄCHSTES', 'UP NEXT')}
      </T>
      {NAECHSTE.map((n, i) => (
        <g key={n.name[0]}>
          <R x={24} y={338 + i * 34} b={252} h={30} r={8} f={F.flaeche} />
          <T x={36} y={357 + i * 34} g={10.5}>
            {w(n.name)}
          </T>
          <T x={264} y={357 + i * 34} g={9.5} f={F.leise} anker="end" art="mono">
            {n.plan}
          </T>
        </g>
      ))}

      {/* Woche */}
      <R x={24} y={412} b={252} h={100} r={10} f={F.flaeche} rand={F.linie} />
      <T x={36} y={430} g={10} w={500}>
        {s(en, 'Diese Woche', 'This week')}
      </T>
      <T x={264} y={430} g={8.5} f={F.dim} anker="end" art="mono">
        {s(en, '42 Sätze · 9.840 kg', '42 sets · 9,840 kg')}
      </T>
      {WOCHE.map((n, i) => {
        const x = 46 + i * 32;
        const h = n ? (n / 16) * 44 : 2;
        return (
          <g key={i}>
            <rect x={x} y={486 - h} width={20} height={h} rx={3} fill={n ? FARBE : F.flaeche2} fillOpacity={i === 4 ? 1 : 0.55} />
            <T x={x + 10} y={502} g={8} f={i === 4 ? F.text : F.dim} anker="middle">
              {tage[i]}
            </T>
          </g>
        );
      })}

      <TelefonReiter reiter={en ? ['Train', 'Plans', 'Body', 'History'] : ['Training', 'Pläne', 'Körper', 'Verlauf']} aktiv={0} farbe={FARBE} />
    </Telefon>
  );
}
