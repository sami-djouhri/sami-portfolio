import type { ReactElement } from 'react';

import { F, Fenster, R, s, T, type AnsichtProps } from './kit';

/**
 * Medien: die Sammlung mit Reitern je Art, rechts „Fehlt noch“ getrennt nach
 * physisch und digital und ein Duell zweier Titel fuer die Rangliste. Alle
 * Titel sind erfunden.
 */
const FARBE = '#ff5a4e';

type Paar = [string, string];
const TITEL: { name: Paar; jahr: number; form: 'p' | 'd' | 'pd'; farbe: string; motiv: number }[] = [
  { name: ['Der stille Hafen', 'The Quiet Harbor'], jahr: 2014, form: 'p', farbe: F.himmel, motiv: 0 },
  { name: ['Nordlicht', 'Northern Light'], jahr: 2019, form: 'pd', farbe: F.tuerkis, motiv: 1 },
  { name: ['Die Uhrmacherin', 'The Watchmaker'], jahr: 2011, form: 'd', farbe: F.akzent, motiv: 2 },
  { name: ['Die Fährfrau', 'The Ferrywoman'], jahr: 2008, form: 'p', farbe: F.blau, motiv: 3 },
  { name: ['Zwölf Laternen', 'Twelve Lanterns'], jahr: 2021, form: 'd', farbe: F.kupfer, motiv: 1 },
  { name: ['Messingvogel', 'Brass Bird'], jahr: 1997, form: 'p', farbe: F.salbei, motiv: 2 },
  { name: ['Salz und Asche', 'Salt and Ash'], jahr: 2016, form: 'pd', farbe: F.rosa, motiv: 0 },
  { name: ['Kalmer Winter', 'Kalm Winter'], jahr: 2003, form: 'p', farbe: F.violett, motiv: 3 },
];
const FEHLT: { name: Paar; was: Paar; art: Paar }[] = [
  { name: ['Die Uhrmacherin', 'The Watchmaker'], was: ['Blu-ray', 'Blu-ray'], art: ['Film', 'Film'] },
  { name: ['Grenzland', 'Borderland'], was: ['Staffel 2', 'Season 2'], art: ['Serie', 'Series'] },
  { name: ['Zwölf Laternen', 'Twelve Lanterns'], was: ['Blu-ray', 'Blu-ray'], art: ['Film', 'Film'] },
  { name: ['Das Moorhaus', 'The Bog House'], was: ['Taschenbuch', 'Paperback'], art: ['Buch', 'Book'] },
];

/** Ein gezeichnetes Cover: Flaeche mit einem ruhigen Motiv. */
function Cover({ x, y, b, h, farbe, motiv }: { x: number; y: number; b: number; h: number; farbe: string; motiv: number }): ReactElement {
  const cx = x + b / 2;
  const cy = y + h / 2;
  const formen = [
    <g key="0">
      <circle cx={cx} cy={y + h * 0.42} r={b * 0.18} fill={farbe} fillOpacity={0.55} />
      <rect x={x} y={y + h * 0.62} width={b} height={h * 0.38} fill={farbe} fillOpacity={0.22} />
    </g>,
    <g key="1">
      <path d={`M${x} ${y + h * 0.7} Q${cx} ${y + h * 0.25} ${x + b} ${y + h * 0.55}`} fill="none" stroke={farbe} strokeWidth={3} strokeOpacity={0.6} />
      <path d={`M${x} ${y + h * 0.8} Q${cx} ${y + h * 0.4} ${x + b} ${y + h * 0.68}`} fill="none" stroke={farbe} strokeWidth={2} strokeOpacity={0.35} />
    </g>,
    <g key="2">
      <circle cx={cx} cy={cy} r={b * 0.26} fill="none" stroke={farbe} strokeWidth={2} strokeOpacity={0.6} />
      <line x1={cx} y1={cy} x2={cx} y2={cy - b * 0.18} stroke={farbe} strokeWidth={2} strokeOpacity={0.8} />
      <line x1={cx} y1={cy} x2={cx + b * 0.12} y2={cy + 4} stroke={farbe} strokeWidth={2} strokeOpacity={0.8} />
    </g>,
    <g key="3">
      <polygon points={`${x + b * 0.2},${y + h * 0.72} ${cx},${y + h * 0.28} ${x + b * 0.8},${y + h * 0.72}`} fill={farbe} fillOpacity={0.35} />
      <rect x={x} y={y + h * 0.72} width={b} height={h * 0.28} fill={farbe} fillOpacity={0.15} />
    </g>,
  ];
  return (
    <g>
      <rect x={x} y={y} width={b} height={h} rx={5} fill={F.flaeche2} />
      {formen[motiv]}
      <rect x={x} y={y} width={b} height={h} rx={5} fill="none" stroke={F.linie} />
    </g>
  );
}

export default function Medien({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  const reiter = en ? ['Films', 'Series', 'Books', 'Games', 'Music'] : ['Filme', 'Serien', 'Bücher', 'Spiele', 'Musik'];
  const form = (f: 'p' | 'd' | 'pd') =>
    f === 'p' ? s(en, 'physisch', 'physical') : f === 'd' ? s(en, 'digital', 'digital') : s(en, 'beides', 'both');
  return (
    <Fenster
      titel={s(en, 'Medien', 'Media')}
      farbe={FARBE}
      label={s(
        en,
        'Medien: Sammlung mit Reitern je Art, Liste was noch fehlt und ein Duell zweier Titel für die Rangliste, alle Titel erfunden',
        'Media: collection with tabs per kind, a list of what is still missing and a duel of two titles for the ranking, all titles invented',
      )}
    >
      {reiter.map((r, i) => (
        <g key={r}>
          <R x={16 + i * 62} y={68} b={58} h={20} r={10} f={i === 0 ? FARBE : F.flaeche} deckung={i === 0 ? 0.22 : 1} />
          <T x={45 + i * 62} y={81.5} g={9} f={i === 0 ? F.text : F.dim} anker="middle" w={i === 0 ? 500 : 400}>
            {r}
          </T>
        </g>
      ))}

      {TITEL.map((t, i) => {
        const x = 16 + (i % 4) * 98;
        const y = 98 + Math.floor(i / 4) * 144;
        return (
          <g key={t.name[0]}>
            <Cover x={x} y={y} b={90} h={104} farbe={t.farbe} motiv={t.motiv} />
            <T x={x} y={y + 118} g={9} w={500}>
              {w(t.name)}
            </T>
            <T x={x} y={y + 130} g={7.5} f={F.dim} art="mono">
              {`${t.jahr} · ${form(t.form)}`}
            </T>
          </g>
        );
      })}

      {/* Fehlt noch */}
      <R x={412} y={68} b={212} h={146} r={10} f={F.flaeche} rand={F.linie} />
      <T x={424} y={87} g={10} w={500}>
        {s(en, 'Fehlt noch', 'Still missing')}
      </T>
      {[s(en, 'physisch', 'physical'), s(en, 'digital', 'digital')].map((k, i) => (
        <g key={k}>
          <R x={516 + i * 52} y={76} b={48} h={16} r={8} f={i === 0 ? FARBE : F.flaeche2} deckung={i === 0 ? 0.22 : 1} />
          <T x={540 + i * 52} y={87} g={8} f={i === 0 ? F.text : F.dim} anker="middle">
            {k}
          </T>
        </g>
      ))}
      {FEHLT.map((f, i) => {
        const y = 98 + i * 28;
        return (
          <g key={f.name[0]}>
            {i ? <line x1={424} x2={612} y1={y} y2={y} stroke={F.linie} /> : null}
            <T x={424} y={y + 12} g={9} w={500}>
              {w(f.name)}
            </T>
            <T x={424} y={y + 23} g={7.5} f={F.dim}>
              {w(f.was)}
            </T>
            <T x={612} y={y + 16} g={8} f={F.leise} anker="end">
              {w(f.art)}
            </T>
          </g>
        );
      })}

      {/* Duell */}
      <R x={412} y={222} b={212} h={162} r={10} f={F.flaeche} rand={F.linie} />
      <T x={424} y={241} g={10} w={500}>
        {s(en, 'Rangliste', 'Ranking')}
      </T>
      <T x={612} y={241} g={8} f={F.dim} anker="end">
        {s(en, 'Welcher gefällt mehr?', 'Which do you like more?')}
      </T>
      {[TITEL[1], TITEL[3]].flatMap((t) => (t ? [t] : [])).map((t, i) => {
        const x = 424 + i * 104;
        return (
          <g key={t.name[0]}>
            <Cover x={x} y={250} b={84} h={74} farbe={t.farbe} motiv={t.motiv} />
            <T x={x} y={338} g={9} w={500}>
              {w(t.name)}
            </T>
            <T x={x} y={350} g={7.5} f={F.dim} art="mono">
              {s(en, `Platz ${i ? 7 : 3}`, `rank ${i ? 7 : 3}`)}
            </T>
          </g>
        );
      })}
      <circle cx={518} cy={287} r={10} fill={F.grund} stroke={FARBE} strokeOpacity={0.6} />
      <T x={518} y={290} g={8} f={FARBE} anker="middle" w={600}>
        vs
      </T>
      <R x={474} y={359} b={88} h={16} r={8} f={F.flaeche2} rand={F.linie} />
      <T x={518} y={370} g={8} f={F.leise} anker="middle">
        {s(en, 'gleich gut', 'equally good')}
      </T>
    </Fenster>
  );
}
