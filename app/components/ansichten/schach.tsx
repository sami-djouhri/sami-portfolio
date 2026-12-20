import type { ReactElement } from 'react';

import { F, Kopfbild, R, s, T, Telefon, TelefonReiter, type AnsichtProps } from './kit';

/**
 * Schach am Telefon: Partie gegen Stockfish, Stellung nach 5. O-O Le7
 * (Spanische Partie), Uhren beider Seiten, Zugliste, Knopf fuer Zuege per
 * Sprache. Partie und Zeiten erfunden.
 */
const FARBE = '#c2b6a2';
const AKZENT = F.akzent;
const HELL = '#5a5042';
const DUNKEL = '#2e2820';

// Reihe 8 bis 1, Spalten a bis h; Grossbuchstaben weiss, klein schwarz.
const STELLUNG = [
  'r.bqk..r',
  '.pppbppp',
  'p.n..n..',
  '....p...',
  'B...P...',
  '.....N..',
  'PPPP.PPP',
  'RNBQ.RK.',
];
// Text-Darstellung erzwingen (U+FE0E), sonst zeichnen manche Telefone den Bauern als Emoji.
const ZEICHEN: Record<string, string> = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };

const ZUEGE_DE = ['e4 e5', 'Sf3 Sc6', 'Lb5 a6', 'La4 Sf6', 'O-O Le7'];
const ZUEGE_EN = ['e4 e5', 'Nf3 Nc6', 'Bb5 a6', 'Ba4 Nf6', 'O-O Be7'];

export default function Schach({ en }: AnsichtProps) {
  const x0 = 30;
  const y0 = 134;
  const f = 30;
  const felder: ReactElement[] = [];
  STELLUNG.forEach((reihe, r) => {
    reihe.split('').forEach((z, c) => {
      const x = x0 + c * f;
      const y = y0 + r * f;
      const hell = (r + c) % 2 === 0;
      // letzter Zug: Le7 von f8 nach e7
      const markiert = (r === 0 && c === 5) || (r === 1 && c === 4);
      felder.push(
        <g key={`${r}-${c}`}>
          <rect x={x} y={y} width={f} height={f} fill={hell ? HELL : DUNKEL} />
          {markiert ? <rect x={x} y={y} width={f} height={f} fill={AKZENT} fillOpacity={0.22} /> : null}
          {z !== '.' ? (
            <text
              x={x + f / 2}
              y={y + f / 2 + 8}
              fontSize={23}
              textAnchor="middle"
              fill={z === z.toUpperCase() ? '#fbf3e6' : '#0a0907'}
              stroke={z === z.toUpperCase() ? '#0a0907' : '#c2b6a2'}
              strokeWidth={0.6}
              fontFamily="'DejaVu Sans', 'Segoe UI Symbol', 'Apple Symbols', 'Noto Sans Symbols 2', serif"
            >
              {`${ZEICHEN[z.toLowerCase()]}︎`}
            </text>
          ) : null}
          {c === 0 ? (
            <T x={x + 2} y={y + 9} g={7} f={hell ? DUNKEL : HELL} w={500}>
              {String(8 - r)}
            </T>
          ) : null}
          {r === 7 ? (
            <T x={x + f - 2} y={y + f - 2} g={7} f={hell ? DUNKEL : HELL} anker="end" w={500}>
              {'abcdefgh'[c]}
            </T>
          ) : null}
        </g>,
      );
    });
  });
  const zuege = en ? ZUEGE_EN : ZUEGE_DE;
  return (
    <Telefon
      titel={s(en, 'Schach', 'Chess')}
      farbe={FARBE}
      label={s(
        en,
        'Schach am Telefon: Partie gegen Stockfish mit Brett, Uhren, Zugliste und Knopf für Züge per Sprache, erfundene Partie',
        'Chess on the phone: a game against Stockfish with board, clocks, move list and a button for moves by voice, invented game',
      )}
    >
      {/* Gegner */}
      <Kopfbild x={42} y={110} r={12} text="SF" farbe={F.leise} />
      <T x={62} y={107} g={11} w={500}>
        Stockfish
      </T>
      <T x={62} y={120} g={8.5} f={F.dim}>
        {s(en, 'Stufe 6 · in der App', 'level 6 · inside the app')}
      </T>
      <R x={214} y={98} b={56} h={24} r={6} f={F.flaeche} rand={F.linie} />
      <T x={242} y={114.5} g={11} f={F.leise} art="mono" anker="middle">
        4:12
      </T>

      {/* Brett */}
      <rect x={x0 - 1} y={y0 - 1} width={f * 8 + 2} height={f * 8 + 2} rx={3} fill="none" stroke={F.linieStark} />
      {felder}

      {/* Ich */}
      <Kopfbild x={42} y={392} r={12} text="EM" farbe={F.rosa} />
      <T x={62} y={389} g={11} w={500}>
        Erika Muster
      </T>
      <T x={62} y={402} g={8.5} f={AKZENT}>
        {s(en, 'am Zug', 'to move')}
      </T>
      <R x={214} y={380} b={56} h={24} r={6} f={AKZENT} deckung={0.18} />
      <rect x={214} y={380} width={56} height={24} rx={6} fill="none" stroke={AKZENT} strokeOpacity={0.6} />
      <T x={242} y={396.5} g={11} f={AKZENT} art="mono" anker="middle" w={500}>
        5:03
      </T>

      {/* Zugliste */}
      <R x={24} y={414} b={252} h={50} r={8} f={F.flaeche} />
      {zuege.map((z, i) => {
        const spalte = i % 3;
        const zeile = Math.floor(i / 3);
        return (
          <g key={z}>
            <T x={34 + spalte * 82} y={433 + zeile * 18} g={9} f={F.dim} art="mono">
              {`${i + 1}.`}
            </T>
            <T x={48 + spalte * 82} y={433 + zeile * 18} g={9} f={i === 4 ? F.text : F.leise} art="mono" w={i === 4 ? 500 : 400}>
              {z}
            </T>
          </g>
        );
      })}
      <T x={266} y={451} g={8} f={F.dim} anker="end">
        PGN
      </T>

      {/* Sprache */}
      <R x={24} y={472} b={252} h={40} r={20} f={F.flaeche2} rand={F.linie} />
      <circle cx={46} cy={492} r={13} fill={AKZENT} fillOpacity={0.9} />
      <rect x={42.5} y={484} width={7} height={11} rx={3.5} fill={F.grund} />
      <path d="M39.5 491 a6.5 6.5 0 0 0 13 0 M46 497.5 v3" fill="none" stroke={F.grund} strokeWidth={1.4} strokeLinecap="round" />
      <T x={68} y={489} g={10.5} w={500}>
        {s(en, 'Zug sagen', 'Say a move')}
      </T>
      <T x={68} y={502} g={8.5} f={F.dim}>
        {s(en, 'etwa „Turm e1“', 'for example "rook e1"')}
      </T>

      <TelefonReiter reiter={en ? ['Game', 'Opponent', 'Archive'] : ['Partie', 'Gegner', 'Archiv']} aktiv={0} farbe={FARBE} />
    </Telefon>
  );
}
