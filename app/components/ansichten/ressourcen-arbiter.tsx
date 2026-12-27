import type { ReactElement } from 'react';

import { F, Fenster, Punkt, R, s, T, type AnsichtProps } from './kit';

/**
 * Ressourcen-Arbiter: der Speicher eines Rechners als Balken, darunter die
 * Rollen mit Zustand und Belegung, rechts die Entscheidungen des Reglers
 * (ein Start, der passt, und eine Absage im Klartext), unten die
 * Leerlauf-Uhr. Rollen und Zahlen erfunden.
 */
type Paar = [string, string];
const AKZENT = F.kupfer;
const GESAMT = 16;

const ROLLEN: { name: Paar; laeuft: boolean; gb: number; bedarf: number; nutzung: Paar; farbe: string }[] = [
  { name: ['Spielserver A', 'Game server A'], laeuft: true, gb: 5.2, bedarf: 6, nutzung: ['3 Spieler', '3 players'], farbe: AKZENT },
  { name: ['Spielserver B', 'Game server B'], laeuft: true, gb: 0, bedarf: 6, nutzung: ['frisch gestartet', 'just started'], farbe: F.akzent },
  { name: ['Wiki', 'Wiki'], laeuft: true, gb: 1.4, bedarf: 1.5, nutzung: ['leer seit 14 min', 'idle for 14 min'], farbe: F.himmel },
  { name: ['Notizen', 'Notes'], laeuft: true, gb: 1.1, bedarf: 1.2, nutzung: ['1 Zugriff', '1 request'], farbe: F.salbei },
  { name: ['Spielserver C', 'Game server C'], laeuft: false, gb: 0, bedarf: 8, nutzung: ['schläft', 'asleep'], farbe: F.dim },
];

const fmt = (n: number, en?: boolean) => (en ? n.toFixed(1) : n.toFixed(1).replace('.', ','));

export default function RessourcenArbiter({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  const teile: { label: string; gb: number; farbe: string; gestrichelt?: boolean }[] = [
    { label: s(en, 'System', 'System'), gb: 1.3, farbe: F.linieStark },
    { label: w(ROLLEN[0]!.name), gb: 5.2, farbe: AKZENT },
    { label: w(ROLLEN[2]!.name), gb: 1.4, farbe: F.himmel },
    { label: w(ROLLEN[3]!.name), gb: 1.1, farbe: F.salbei },
    { label: s(en, 'B, angemeldet', 'B, declared'), gb: 6, farbe: F.akzent, gestrichelt: true },
  ];
  const belegt = teile.reduce((a, t) => a + t.gb, 0);
  const bx = 16;
  const bb = 608;
  let x = bx;
  return (
    <Fenster
      titel={s(en, 'Regler', 'Arbiter')}
      kopf={false}
      label={s(
        en,
        'Speicher-Regler: Belegung eines Rechners, Rollen mit Zustand, eine Startentscheidung, eine Absage wegen zu wenig Speicher und die Leerlauf-Uhr, erfundene Daten',
        'Memory arbiter: usage of one machine, roles with their state, a start decision, a refusal for lack of memory and the idle clock, invented data',
      )}
    >
      <rect x="0" y="28" width="640" height="30" fill={F.grund} />
      <line x1="0" y1="58" x2="640" y2="58" stroke={F.linie} />
      <rect x="16" y="37" width="12" height="12" rx="3" fill={AKZENT} fillOpacity={0.9} />
      <T x={36} y={47} g={11.5} w={500}>
        {s(en, 'Regler', 'Arbiter')}
      </T>
      <T x={624} y={46.5} g={9} f={F.dim} art="mono" anker="end">
        {s(en, 'Wirt 16 GB · Lauf jede Minute', 'host 16 GB · runs every minute')}
      </T>

      {/* Speicherbalken */}
      <T x={16} y={80} g={9} f={F.dim} w={500}>
        {s(en, 'ARBEITSSPEICHER', 'MEMORY')}
      </T>
      <T x={624} y={80} g={9} f={F.leise} art="mono" anker="end">
        {s(en, `${fmt(belegt)} von 16 GB vergeben · frei ${fmt(GESAMT - belegt)} GB`, `${fmt(belegt, true)} of 16 GB taken · free ${fmt(GESAMT - belegt, true)} GB`)}
      </T>
      <rect x={bx} y={88} width={bb} height={18} rx={5} fill={F.flaeche2} />
      {teile.map((t) => {
        const b = (t.gb / GESAMT) * bb;
        const el = (
          <g key={t.label}>
            <rect
              x={x + 1}
              y={89}
              width={b - 2}
              height={16}
              rx={4}
              fill={t.farbe}
              fillOpacity={t.gestrichelt ? 0.14 : 0.55}
              stroke={t.gestrichelt ? t.farbe : undefined}
              strokeDasharray={t.gestrichelt ? '3 2' : undefined}
            />
          </g>
        );
        x += b;
        return el;
      })}
      {/* Legende */}
      {teile.reduce<{ lx: number; el: ReactElement[] }>(
        (acc, t) => {
          acc.el.push(
            <g key={t.label}>
              <rect x={acc.lx} y={115} width={8} height={8} rx={2} fill={t.farbe} fillOpacity={t.gestrichelt ? 0.3 : 0.7} />
              <T x={acc.lx + 12} y={122.5} g={8.5} f={F.leise}>
                {`${t.label} ${fmt(t.gb, en)}`}
              </T>
            </g>,
          );
          acc.lx += 12 + (t.label.length + 4) * 8.5 * 0.56 + 18;
          return acc;
        },
        { lx: 16, el: [] },
      ).el}

      {/* Rollen */}
      <R x={16} y={136} b={384} h={164} r={8} f={F.flaeche} rand={F.linie} />
      <T x={28} y={153} g={8.5} f={F.dim}>
        {s(en, 'Rolle', 'Role')}
      </T>
      <T x={150} y={153} g={8.5} f={F.dim}>
        {s(en, 'Zustand', 'State')}
      </T>
      <T x={224} y={153} g={8.5} f={F.dim}>
        {s(en, 'Auslastung', 'Occupancy')}
      </T>
      <T x={388} y={153} g={8.5} f={F.dim} anker="end">
        {s(en, 'belegt / Bedarf', 'used / need')}
      </T>
      <line x1={28} x2={388} y1={160} y2={160} stroke={F.linie} />
      {ROLLEN.map((r, i) => {
        const y = 179 + i * 25;
        return (
          <g key={r.name[0]}>
            <rect x={28} y={y - 8} width={3} height={10} rx={1} fill={r.farbe} />
            <T x={37} y={y} g={9.5} f={r.laeuft ? F.text : F.dim}>
              {w(r.name)}
            </T>
            <Punkt x={154} y={y - 3} f={r.laeuft ? F.erfolg : F.dim} r={3} />
            <T x={162} y={y} g={8.5} f={r.laeuft ? F.erfolg : F.dim}>
              {r.laeuft ? s(en, 'läuft', 'running') : s(en, 'schläft', 'asleep')}
            </T>
            <T x={224} y={y} g={8.5} f={F.leise}>
              {r.laeuft ? w(r.nutzung) : '-'}
            </T>
            <T x={388} y={y} g={8.5} f={F.leise} art="mono" anker="end">
              {`${r.gb ? fmt(r.gb, en) : '-'} / ${fmt(r.bedarf, en)} GB`}
            </T>
          </g>
        );
      })}

      {/* Leerlauf-Uhr */}
      <R x={16} y={308} b={384} h={76} r={8} f={F.flaeche} rand={F.linie} />
      <circle cx={52} cy={346} r={22} fill="none" stroke={F.flaeche2} strokeWidth={5} />
      <circle
        cx={52}
        cy={346}
        r={22}
        fill="none"
        stroke={F.himmel}
        strokeWidth={5}
        strokeDasharray={`${(14 / 30) * 2 * Math.PI * 22} ${2 * Math.PI * 22}`}
        transform="rotate(-90 52 346)"
        strokeLinecap="round"
      />
      <T x={52} y={350} g={10} anker="middle" art="mono" w={500}>
        14
      </T>
      <T x={88} y={334} g={10} w={500}>
        {s(en, 'Leerlauf-Uhr: Wiki', 'Idle clock: Wiki')}
      </T>
      <T x={88} y={349} g={8.5} f={F.leise}>
        {s(en, 'leer seit 14 min, schläft nach 30 min ein', 'idle for 14 min, goes to sleep after 30 min')}
      </T>
      <T x={88} y={363} g={8.5} f={F.dim}>
        {s(en, 'unter 15 min ohne Zugriff: wird nicht verdrängt', 'under 15 min without access: not pushed out')}
      </T>

      {/* Entscheidungen */}
      <T x={412} y={150} g={9} f={F.dim} w={500}>
        {s(en, 'ENTSCHEIDUNGEN', 'DECISIONS')}
      </T>
      <R x={412} y={158} b={212} h={100} r={8} f={F.erfolg} deckung={0.08} />
      <rect x={412} y={158} width={2.5} height={100} rx={1} fill={F.erfolg} />
      <T x={424} y={175} g={8} f={F.dim} art="mono">
        10:31
      </T>
      <T x={612} y={175} g={9} f={F.erfolg} w={500} anker="end">
        {s(en, 'passt, startet', 'fits, starting')}
      </T>
      <T x={424} y={193} g={10} w={500}>
        {s(en, 'Spielserver B', 'Game server B')}
      </T>
      <T x={424} y={210} g={8.5} f={F.leise} art="mono">
        {s(en, 'Untergrenze 6,0 GB', 'floor 6.0 GB')}
      </T>
      <T x={424} y={224} g={8.5} f={F.leise} art="mono">
        {s(en, 'frei gemessen 7,0 GB', 'measured free 7.0 GB')}
      </T>
      <T x={424} y={242} g={8} f={F.dim}>
        {s(en, 'zählt 3 min mit dem Bedarf', 'counts its need for 3 min')}
      </T>

      <R x={412} y={266} b={212} h={118} r={8} f={F.fehler} deckung={0.08} />
      <rect x={412} y={266} width={2.5} height={118} rx={1} fill={F.fehler} />
      <T x={424} y={283} g={8} f={F.dim} art="mono">
        10:33
      </T>
      <T x={612} y={283} g={9} f={F.fehler} w={500} anker="end">
        {s(en, 'zu wenig Speicher', 'not enough memory')}
      </T>
      <T x={424} y={301} g={10} w={500}>
        {s(en, 'Spielserver C', 'Game server C')}
      </T>
      <T x={424} y={318} g={8.5} f={F.leise} art="mono">
        {s(en, 'Untergrenze 8,0 GB', 'floor 8.0 GB')}
      </T>
      <T x={424} y={332} g={8.5} f={F.leise} art="mono">
        {s(en, 'frei 1,0 GB, mit Wiki 2,4 GB', 'free 1.0 GB, with Wiki 2.4 GB')}
      </T>
      <T x={424} y={350} g={8} f={F.dim}>
        {s(en, 'A hat Spieler, wird nicht verdrängt', 'A has players, is not evicted')}
      </T>
      <T x={424} y={364} g={8} f={F.dim}>
        {s(en, 'Absage im Chat und in der Übersicht', 'refusal in chat and overview')}
      </T>
    </Fenster>
  );
}
