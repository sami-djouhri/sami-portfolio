import type { ReactElement } from 'react';

import { Balken, F, Fenster, Punkt, R, s, T, type AnsichtProps } from './kit';

const TAGE = { de: ['Mo 7', 'Di 8', 'Mi 9', 'Do 10', 'Fr 11'], en: ['Mon 7', 'Tue 8', 'Wed 9', 'Thu 10', 'Fri 11'] };
const TERMINE: { tag: number; von: number; dauer: number; text: [string, string]; farbe: string; sitzung?: boolean }[] = [
  { tag: 0, von: 9, dauer: 1.5, text: ['Planung Woche', 'Plan the week'], farbe: F.blau, sitzung: true },
  { tag: 0, von: 13, dauer: 1, text: ['Zahnarzt', 'Dentist'], farbe: F.rosa },
  { tag: 1, von: 10, dauer: 2, text: ['Werkstatt', 'Garage'], farbe: F.tuerkis, sitzung: false },
  { tag: 2, von: 8, dauer: 1, text: ['Laufen', 'Run'], farbe: F.erfolg, sitzung: true },
  { tag: 2, von: 11, dauer: 1.5, text: ['Steuer ordnen', 'Sort taxes'], farbe: F.akzent },
  { tag: 2, von: 15, dauer: 1, text: ['Anruf Oma', 'Call Grandma'], farbe: F.rosa },
  { tag: 3, von: 9, dauer: 3, text: ['Projekttag', 'Project day'], farbe: F.violett },
  { tag: 4, von: 12, dauer: 1, text: ['Markt', 'Market'], farbe: F.kupfer },
  { tag: 4, von: 16, dauer: 1, text: ['Kino', 'Cinema'], farbe: F.himmel },
];

export default function Kalender({ en }: AnsichtProps) {
  const tage = en ? TAGE.en : TAGE.de;
  const x0 = 54;
  const spalte = 76;
  const y0 = 116;
  const stunde = 27.5;
  return (
    <Fenster
      titel={s(en, 'Kalender', 'Calendar')}
      farbe={F.blau}
      label={s(en, 'Wochenansicht des Kalenders mit Sekretärs-Leiste, Terminen, einer freien Lücke und der Tagesplanung, erfundene Daten', 'Calendar week view with the assistant bar, appointments, a free gap and the day plan, invented data')}
    >
      {/* Kopf der Woche */}
      <T x={16} y={80} g={13} w={500}>
        {s(en, 'Dezember, Woche 50', 'December, week 50')}
      </T>
      {(en ? ['Week', 'Month', 'Year', 'Day'] : ['Woche', 'Monat', 'Jahr', 'Tag']).map((r, i) => (
        <g key={r}>
          <R x={240 + i * 50} y={68} b={46} h={18} r={9} f={i === 0 ? F.blau : F.flaeche} deckung={i === 0 ? 0.25 : 1} />
          <T x={263 + i * 50} y={80.5} g={9} f={i === 0 ? F.text : F.dim} anker="middle">
            {r}
          </T>
        </g>
      ))}
      {/* Sekretaers-Leiste */}
      <R x={16} y={92} b={420} h={20} r={6} f={F.flaeche} rand={F.linie} />
      <T x={24} y={105.5} g={8} f={F.dim} art="mono">
        {s(en, 'ALS NÄCHSTES', 'NEXT')}
      </T>
      <T x={en ? 52 : 86} y={105.5} g={8.5} w={500}>
        {s(en, 'Steuer ordnen 11:00', 'Sort taxes 11:00')}
      </T>
      <Punkt x={196} y={102} f={F.akzent} r={2.5} />
      <T x={203} y={105.5} g={8.5} f={F.leise}>
        {s(en, '1 Rückfrage', '1 question')}
      </T>
      <Punkt x={262} y={102} f={F.leise} r={2.5} />
      <T x={269} y={105.5} g={8.5} f={F.leise}>
        {s(en, '1 Lücke', '1 gap')}
      </T>
      <Punkt x={322} y={102} f={F.erfolg} r={2.5} />
      <T x={329} y={105.5} g={8.5} f={F.leise}>
        {s(en, '2 von 3 abgehakt', '2 of 3 ticked')}
      </T>
      {tage.map((t, i) => (
        <T key={t} x={x0 + i * spalte + 6} y={y0 + 4} g={9.5} f={i === 2 ? F.blau : F.dim} w={i === 2 ? 500 : 400}>
          {t}
        </T>
      ))}
      {/* Raster */}
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <line x1={x0} x2={x0 + 5 * spalte} y1={y0 + 12 + i * stunde} y2={y0 + 12 + i * stunde} stroke={F.linie} />
          <T x={x0 - 8} y={y0 + 15 + i * stunde} g={8} f={F.dim} anker="end" art="mono">
            {`${8 + i}:00`}
          </T>
        </g>
      ))}
      {tage.map((_, i) => (
        <line key={i} x1={x0 + i * spalte} x2={x0 + i * spalte} y1={y0 + 12} y2={y0 + 12 + 9 * stunde} stroke={F.linie} />
      ))}
      {/* Freie Luecke, gestrichelt */}
      <rect x={x0 + 3 * spalte + 3} y={y0 + 12 + 5 * stunde + 1} width={spalte - 6} height={2 * stunde - 3} rx={4} fill="none" stroke={F.leise} strokeDasharray="3 3" />
      <T x={x0 + 3 * spalte + 10} y={y0 + 12 + 5 * stunde + 14} g={8} f={F.leise}>
        {s(en, 'frei, 2 h', 'free, 2 h')}
      </T>
      <T x={x0 + 3 * spalte + 10} y={y0 + 12 + 5 * stunde + 25} g={7.5} f={F.dim}>
        {s(en, 'Lesen passt', 'Reading fits')}
      </T>
      {/* Jetzt-Linie */}
      <line x1={x0 + 2 * spalte} x2={x0 + 3 * spalte} y1={y0 + 12 + 2.6 * stunde} y2={y0 + 12 + 2.6 * stunde} stroke={F.fehler} strokeWidth={1.5} />
      <Punkt x={x0 + 2 * spalte} y={y0 + 12 + 2.6 * stunde} f={F.fehler} r={3} />
      {TERMINE.map((e) => {
        const y = y0 + 12 + (e.von - 8) * stunde + 1;
        return (
          <g key={`${e.tag}-${e.von}`}>
            <rect x={x0 + e.tag * spalte + 3} y={y} width={spalte - 6} height={e.dauer * stunde - 3} rx={4} fill={e.farbe} fillOpacity={0.18} />
            <rect x={x0 + e.tag * spalte + 3} y={y} width={2.5} height={e.dauer * stunde - 3} rx={1} fill={e.farbe} />
            <T x={x0 + e.tag * spalte + 10} y={y + 12} g={8.5} w={500}>
              {en ? e.text[1] : e.text[0]}
            </T>
            <T x={x0 + e.tag * spalte + 10} y={y + 22} g={7.5} f={F.dim} art="mono">
              {`${Math.floor(e.von)}:${e.von % 1 ? '30' : '00'}`}
            </T>
            {e.sitzung !== undefined ? (
              <g>
                <circle cx={x0 + (e.tag + 1) * spalte - 11} cy={y + 19} r={4.5} fill={e.sitzung ? e.farbe : 'none'} stroke={e.farbe} strokeWidth={1.2} />
                {e.sitzung ? <path d={`M${x0 + (e.tag + 1) * spalte - 13.2} ${y + 19.2} l1.6 1.6 l3 -3.2`} stroke="#0b0c0e" strokeWidth={1.3} fill="none" /> : null}
              </g>
            ) : null}
          </g>
        );
      })}

      {/* Dein Tag */}
      <R x={452} y={68} b={172} h={316} r={10} f={F.flaeche} rand={F.linie} />
      <T x={466} y={90} g={12} w={500}>
        {s(en, 'Dein Tag', 'Your day')}
      </T>
      <T x={466} y={104} g={8.5} f={F.dim}>
        {s(en, 'Mittwoch, Arbeitstag', 'Wednesday, work day')}
      </T>
      {[
        [s(en, 'Energie', 'Energy'), 0.7, F.erfolg],
        [s(en, 'Schlaf', 'Sleep'), 0.8, F.blau],
        [s(en, 'Verplant', 'Booked'), 0.55, F.akzent],
      ].map(([l, a, c], i) => (
        <g key={l as string}>
          <T x={466} y={128 + i * 26} g={8.5} f={F.leise}>
            {l as string}
          </T>
          <Balken x={466} y={133 + i * 26} b={144} anteil={a as number} farbe={c as string} h={5} />
        </g>
      ))}
      <T x={466} y={218} g={9} f={F.leise} w={500}>
        {s(en, 'Tagesdecke', 'Day plan')}
      </T>
      {[
        [s(en, 'Laufen', 'Run'), 1, F.erfolg],
        [s(en, 'Arbeit', 'Work'), 2.2, F.violett],
        [s(en, 'Steuer ordnen', 'Sort taxes'), 1.3, F.akzent],
        [s(en, 'Pause', 'Break'), 0.9, F.linieStark],
        [s(en, 'Anruf Oma', 'Call Grandma'), 1, F.rosa],
        [s(en, 'Lesen', 'Read'), 1, F.himmel],
      ].reduce<{ y: number; el: ReactElement[] }>(
        (acc, [l, h, c]) => {
          const hoehe = (h as number) * 18;
          acc.el.push(
            <g key={l as string}>
              <rect x={466} y={acc.y} width={144} height={hoehe - 3} rx={4} fill={c as string} fillOpacity={0.2} />
              <T x={474} y={acc.y + Math.min(hoehe - 3, 18) / 2 + 3.5} g={8.5}>
                {l as string}
              </T>
            </g>,
          );
          acc.y += hoehe;
          return acc;
        },
        { y: 228, el: [] },
      ).el}
      <R x={466} y={360} b={144} h={16} r={8} f={F.blau} deckung={0.25} />
      <T x={538} y={371} g={8.5} anker="middle">
        {s(en, 'Feierabend heute', 'Done for today')}
      </T>
    </Fenster>
  );
}
