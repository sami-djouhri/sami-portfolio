import type { ReactElement } from 'react';

import { Balken, breite, Chip, F, Fenster, Haken, R, s, T, type AnsichtProps } from './kit';

/**
 * Aufgaben: „Heute“ nach überfällig, heute und später, rechts die
 * Tagesauslastung, der Vorschlag „Tag planen“ mit Uhrzeiten und Begründung
 * und die Tagesziele A, B und C. Erfundene Daten.
 */
const FARBE = '#ffb000';

type Paar = [string, string];
type Prio = 'A' | 'B' | 'C';
type Zeile = { text: Paar; prio: Prio; dauer: string; projekt: Paar; faellig?: Paar; hinweis?: Paar; an?: boolean };

const PRIO_FARBE: Record<Prio, string> = { A: FARBE, B: F.blau, C: F.dim };

const GRUPPEN: { name: Paar; farbe: string; zeilen: Zeile[] }[] = [
  {
    name: ['Überfällig', 'Overdue'],
    farbe: F.fehler,
    zeilen: [
      { text: ['Steuerbescheid prüfen', 'Check tax notice'], prio: 'A', dauer: '45 min', projekt: ['Haushalt', 'Home'], faellig: ['seit Mo', 'since Mon'], hinweis: ['3x verschoben', 'postponed 3x'] },
      { text: ['Fahrrad zur Inspektion', 'Bike to the service'], prio: 'B', dauer: '30 min', projekt: ['Alltag', 'Daily'], faellig: ['gestern', 'yesterday'] },
    ],
  },
  {
    name: ['Heute', 'Today'],
    farbe: FARBE,
    zeilen: [
      { text: ['Angebot Stadtwerke vergleichen', 'Compare utility offer'], prio: 'A', dauer: '60 min', projekt: ['Haushalt', 'Home'] },
      { text: ['Erika Muster zurückrufen', 'Call back Erika Muster'], prio: 'B', dauer: '15 min', projekt: ['Alltag', 'Daily'] },
      { text: ['Gartenplan skizzieren', 'Sketch the garden plan'], prio: 'C', dauer: '90 min', projekt: ['Garten', 'Garden'] },
      { text: ['Altpapier rausstellen', 'Put out paper recycling'], prio: 'C', dauer: '5 min', projekt: ['Alltag', 'Daily'], an: true },
    ],
  },
  {
    name: ['Später', 'Later'],
    farbe: F.dim,
    zeilen: [
      { text: ['Winterreifen bestellen', 'Order winter tyres'], prio: 'B', dauer: '20 min', projekt: ['Auto', 'Car'], faellig: ['Fr 11.', 'Fri 11'] },
      { text: ['Fotobuch zusammenstellen', 'Put together photo book'], prio: 'C', dauer: '120 min', projekt: ['Familie', 'Family'], faellig: ['Mo 14.', 'Mon 14'] },
    ],
  },
];

const PLAN: { zeit: string; text: Paar; grund: Paar }[] = [
  { zeit: '09:00', text: ['Angebot Stadtwerke vergleichen', 'Compare utility offer'], grund: ['Priorität A, morgens am frischesten', 'Priority A, freshest in the morning'] },
  { zeit: '10:15', text: ['Steuerbescheid prüfen', 'Check tax notice'], grund: ['überfällig, vor dem Mittag', 'overdue, before lunch'] },
  { zeit: '13:00', text: ['Erika Muster zurückrufen', 'Call back Erika Muster'], grund: ['kurz, passt nach dem Termin', 'short, fits after the appointment'] },
  { zeit: '15:30', text: ['Gartenplan skizzieren', 'Sketch the garden plan'], grund: ['freier Block bis 17 Uhr', 'free slot until 5 pm'] },
];

const ZIELE: { prio: Prio; text: Paar; an?: boolean }[] = [
  { prio: 'A', text: ['Angebot entscheiden', 'Decide on the offer'] },
  { prio: 'B', text: ['30 Minuten Bewegung', '30 minutes of exercise'], an: true },
  { prio: 'C', text: ['Schreibtisch aufräumen', 'Tidy the desk'] },
];

function PrioMarke({ x, y, prio }: { x: number; y: number; prio: Prio }) {
  const c = PRIO_FARBE[prio];
  return (
    <g>
      <rect x={x} y={y} width={13} height={13} rx={3} fill={c} fillOpacity={0.18} stroke={c} strokeOpacity={0.5} />
      <T x={x + 6.5} y={y + 9.6} g={8} f={c} anker="middle" w={600}>
        {prio}
      </T>
    </g>
  );
}

export default function Aufgaben({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);

  let y = 130;
  const zeilen: ReactElement[] = [];
  for (const g of GRUPPEN) {
    zeilen.push(
      <g key={g.name[0]}>
        <T x={18} y={y + 9} g={8.5} f={g.farbe} w={600}>
          {w(g.name).toUpperCase()}
        </T>
        <T x={394} y={y + 9} g={8.5} f={F.dim} anker="end" art="mono">
          {String(g.zeilen.length)}
        </T>
      </g>,
    );
    y += 15;
    for (const z of g.zeilen) {
      const titel = w(z.text);
      let xr = 44 + breite(titel, 10) + 8;
      const teile: ReactElement[] = [];
      if (z.faellig) {
        teile.push(
          <T key="f" x={xr} y={y + 14} g={8.5} f={g.farbe === F.dim ? F.leise : g.farbe}>
            {w(z.faellig)}
          </T>,
        );
        xr += breite(w(z.faellig), 8.5) + 8;
      }
      if (z.hinweis) {
        teile.push(<Chip key="h" x={xr} y={y + 3} text={w(z.hinweis)} farbe={F.warnung} g={8} />);
      }
      zeilen.push(
        <g key={z.text[0]} opacity={z.an ? 0.45 : 1}>
          <R x={16} y={y} b={380} h={21} r={5} f={F.flaeche} />
          {g.farbe === F.fehler ? <rect x={16} y={y} width={2.5} height={21} rx={1} fill={F.fehler} /> : null}
          <Haken x={26} y={y + 4.5} an={z.an} farbe={FARBE} g={11} />
          <T x={44} y={y + 14} g={10} w={500}>
            {titel}
          </T>
          {teile}
          <PrioMarke x={293} y={y + 4} prio={z.prio} />
          <T x={311} y={y + 14} g={8.5} f={F.dim}>
            {w(z.projekt)}
          </T>
          <T x={388} y={y + 14} g={8.5} f={F.leise} anker="end" art="mono">
            {z.dauer}
          </T>
        </g>,
      );
      y += 24;
    }
    y += 5;
  }

  return (
    <Fenster
      titel={s(en, 'Aufgaben', 'Tasks')}
      farbe={FARBE}
      label={s(
        en,
        'Aufgaben-App: Heute nach überfällig, heute und später, Tagesauslastung, Vorschlag zum Tag planen und Tagesziele, erfundene Daten',
        'Task app: today sorted into overdue, today and later, day load, a plan-the-day proposal and daily goals, invented data',
      )}
    >
      {/* Kopf */}
      <T x={16} y={84} g={14} w={500}>
        {s(en, 'Heute', 'Today')}
      </T>
      <T x={16 + breite(s(en, 'Heute', 'Today'), 14) + 10} y={84} g={9.5} f={F.dim}>
        {s(en, 'Mittwoch, 9. Dezember', 'Wednesday, 9 December')}
      </T>
      <R x={16} y={94} b={380} h={26} r={13} f={F.flaeche2} rand={F.linie} />
      <T x={32} y={111} g={9.5} f={F.dim}>
        {s(en, 'Neue Aufgabe: Reifen wechseln !B 30m #Auto', 'New task: change tyres !B 30m #Car')}
      </T>
      <circle cx={383} cy={107} r={9} fill={FARBE} fillOpacity={0.85} />
      <path d="M379 107 h8 M383 103 v8" stroke={F.grund} strokeWidth={1.8} strokeLinecap="round" />
      {zeilen}

      {/* Tagesauslastung */}
      <R x={408} y={68} b={216} h={58} r={10} f={F.flaeche} rand={F.linie} />
      <T x={420} y={86} g={10} w={500}>
        {s(en, 'Tagesauslastung', 'Day load')}
      </T>
      <T x={612} y={86} g={9} f={FARBE} anker="end" art="mono">
        {s(en, '5,5 / 7 h', '5.5 / 7 h')}
      </T>
      <Balken x={420} y={94} b={192} anteil={0.79} farbe={FARBE} h={6} />
      <T x={420} y={116} g={8.5} f={F.dim}>
        {s(en, 'noch 1,5 h frei, zwei Termine eingerechnet', '1.5 h left, two appointments counted')}
      </T>

      {/* Tag planen */}
      <R x={408} y={134} b={216} h={156} r={10} f={F.flaeche} rand={F.linie} />
      <T x={420} y={153} g={11} w={500}>
        {s(en, 'Tag planen', 'Plan the day')}
      </T>
      <T x={612} y={153} g={8.5} f={F.dim} anker="end">
        {s(en, 'Vorschlag', 'Proposal')}
      </T>
      {PLAN.map((p, i) => (
        <g key={p.zeit}>
          <T x={420} y={170 + i * 24} g={9} f={FARBE} art="mono">
            {p.zeit}
          </T>
          <T x={456} y={170 + i * 24} g={9} w={500}>
            {w(p.text)}
          </T>
          <T x={456} y={181 + i * 24} g={8} f={F.dim}>
            {w(p.grund)}
          </T>
        </g>
      ))}
      <R x={420} y={266} b={192} h={16} r={8} f={FARBE} deckung={0.22} />
      <T x={516} y={277} g={8.5} anker="middle" w={500}>
        {s(en, 'Übernehmen', 'Apply')}
      </T>

      {/* Tagesziele */}
      <R x={408} y={298} b={216} h={86} r={10} f={F.flaeche} rand={F.linie} />
      <T x={420} y={316} g={10} w={500}>
        {s(en, 'Tagesziele', 'Daily goals')}
      </T>
      {ZIELE.map((z, i) => (
        <g key={z.prio} opacity={z.an ? 0.5 : 1}>
          <PrioMarke x={420} y={326 + i * 18} prio={z.prio} />
          <T x={440} y={336 + i * 18} g={9.5}>
            {w(z.text)}
          </T>
          <Haken x={600} y={327 + i * 18} an={z.an} farbe={FARBE} g={11} />
        </g>
      ))}
    </Fenster>
  );
}
