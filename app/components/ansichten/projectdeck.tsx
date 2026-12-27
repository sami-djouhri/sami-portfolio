import { Balken, breite, F, Fenster, Punkt, R, s, T, type AnsichtProps } from './kit';

const FARBE = '#b48cff';

type Paar = [string, string];

const KACHELN: { label: Paar; wert: Paar; farbe: string }[] = [
  { label: ['Aktive Projekte', 'Active projects'], wert: ['3', '3'], farbe: FARBE },
  { label: ['Offene Aufgaben', 'Open tasks'], wert: ['23', '23'], farbe: F.text },
  { label: ['Fristen diese Woche', 'Deadlines this week'], wert: ['2', '2'], farbe: F.warnung },
  { label: ['Stunden diese Woche', 'Hours this week'], wert: ['11,5 h', '11.5 h'], farbe: F.text },
];

type Status = 'aktiv' | 'pflege' | 'eingefroren';
const STATUS: Record<Status, { text: Paar; farbe: string }> = {
  aktiv: { text: ['Aktiv', 'active'], farbe: F.erfolg },
  pflege: { text: ['Pflege', 'maintenance'], farbe: F.blau },
  eingefroren: { text: ['Eingefroren', 'frozen'], farbe: F.dim },
};

const PROJEKTE: { name: Paar; status: Status; anteil: number; frist: Paar; ueber?: boolean }[] = [
  { name: ['Vereinsfest Musterstadt', 'Musterstadt club fair'], status: 'aktiv', anteil: 0.8, frist: ['07.12.', 'Dec 7'], ueber: true },
  { name: ['Gartenhaus', 'Garden shed'], status: 'aktiv', anteil: 0.6, frist: ['11.12.', 'Dec 11'] },
  { name: ['Spanischkurs', 'Spanish course'], status: 'aktiv', anteil: 0.45, frist: ['20.01.', 'Jan 20'] },
  { name: ['Rezeptsammlung', 'Recipe collection'], status: 'pflege', anteil: 1, frist: ['keine', 'none'] },
  { name: ['Fotobuch 2026', 'Photo book 2026'], status: 'eingefroren', anteil: 0.3, frist: ['offen', 'open'] },
];

/** Stunden dieser Woche gegen das Wochenbudget, Summe 11,5 von 15 wie die Kachel. */
const AUFWAND: { name: Paar; ist: number; budget: number }[] = [
  { name: ['Vereinsfest', 'Club fair'], ist: 5, budget: 6 },
  { name: ['Gartenhaus', 'Garden shed'], ist: 4.5, budget: 6 },
  { name: ['Spanischkurs', 'Spanish course'], ist: 2, budget: 3 },
];

export default function ProjectDeck({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  return (
    <Fenster
      titel={s(en, 'Projekte', 'Projects')}
      farbe={FARBE}
      label={s(
        en,
        'Startseite der App Projekte mit Kennzahlen, Hinweisen auf überfällige Fristen, Projektliste mit Status und dem Aufwand der Woche gegen das Budget, erfundene Projekte',
        'Start page of the Projects app with key figures, hints on overdue deadlines, a project list with status and this week’s effort against the budget, invented projects',
      )}
    >
      <T x={16} y={82} g={13} w={500}>
        {s(en, 'Übersicht', 'Overview')}
      </T>
      <T x={624} y={82} g={9} f={F.dim} anker="end">
        {s(en, 'Woche 50', 'Week 50')}
      </T>

      {/* Kennzahlen */}
      {KACHELN.map((k, i) => {
        const x = 16 + i * 154;
        return (
          <g key={k.label[0]}>
            <R x={x} y={92} b={146} h={50} r={9} f={F.flaeche} rand={F.linie} />
            <T x={x + 12} y={108} g={8.5} f={F.dim}>
              {w(k.label)}
            </T>
            <T x={x + 12} y={131} g={14} f={k.farbe} art="mono" w={500}>
              {w(k.wert)}
            </T>
          </g>
        );
      })}

      {/* Hinweise */}
      <R x={16} y={150} b={608} h={22} r={6} f={F.fehler} deckung={0.1} />
      <Punkt x={28} y={161} f={F.fehler} r={3} />
      <T x={38} y={164.5} g={9} f={F.text}>
        {s(en, 'Frist überfällig: Vereinsfest Musterstadt, Flyer drucken, seit 2 Tagen', 'Deadline overdue: Musterstadt club fair, print flyers, for 2 days')}
      </T>
      <R x={16} y={176} b={608} h={22} r={6} f={F.warnung} deckung={0.08} />
      <Punkt x={28} y={187} f={F.warnung} r={3} />
      <T x={38} y={190.5} g={9} f={F.text}>
        {s(en, 'Nächste Aktion fehlt: Spanischkurs, was ist der nächste Schritt?', 'Next action missing: Spanish course, what is the next step?')}
      </T>

      {/* Projektliste */}
      <R x={16} y={206} b={404} h={178} r={10} f={F.flaeche} rand={F.linie} />
      {[
        [s(en, 'Projekt', 'Project'), 28],
        ['Status', 196],
        [s(en, 'Fortschritt', 'Progress'), 286],
        [s(en, 'Frist', 'Due'), 378],
      ].map(([t, x]) => (
        <T key={t as string} x={x as number} y={224} g={8.5} f={F.dim} w={600}>
          {(t as string).toUpperCase()}
        </T>
      ))}
      <line x1={28} x2={408} y1={231} y2={231} stroke={F.linie} />
      {PROJEKTE.map((p, i) => {
        const y = 236 + i * 29;
        const st = STATUS[p.status];
        const stText = w(st.text);
        return (
          <g key={p.name[0]} opacity={p.status === 'eingefroren' ? 0.7 : 1}>
            <rect x={28} y={y + 6} width={10} height={10} rx={2.5} fill={FARBE} fillOpacity={0.25} stroke={FARBE} strokeOpacity={0.6} />
            <T x={46} y={y + 15} g={10} w={500}>
              {w(p.name)}
            </T>
            <rect x={196} y={y + 4} width={breite(stText, 8.5) + 12} height={15} rx={7.5} fill={st.farbe} fillOpacity={0.14} />
            <T x={202} y={y + 14.5} g={8.5} f={st.farbe}>
              {stText}
            </T>
            <Balken x={286} y={y + 9} b={56} anteil={p.anteil} farbe={FARBE} h={5} />
            <T x={348} y={y + 15} g={8} f={F.dim} art="mono">
              {`${Math.round(p.anteil * 100)}%`}
            </T>
            <T x={378} y={y + 15} g={9} f={p.ueber ? F.fehler : F.leise} art="mono">
              {w(p.frist)}
            </T>
            {i < PROJEKTE.length - 1 ? <line x1={28} x2={408} y1={y + 25} y2={y + 25} stroke={F.linie} strokeOpacity={0.6} /> : null}
          </g>
        );
      })}

      {/* Aufwand der Woche */}
      <R x={430} y={206} b={194} h={178} r={10} f={F.flaeche} rand={F.linie} />
      <T x={442} y={226} g={11} w={500}>
        {s(en, 'Aufwand', 'Effort')}
      </T>
      <T x={442} y={240} g={8.5} f={F.dim}>
        {s(en, 'Diese Woche gegen das Budget', 'This week against the budget')}
      </T>
      {AUFWAND.map((a, i) => {
        const y = 254 + i * 24;
        return (
          <g key={a.name[0]}>
            <T x={442} y={y + 8} g={9}>
              {w(a.name)}
            </T>
            <T x={612} y={y + 8} g={8.5} f={F.leise} anker="end" art="mono">
              {en ? `${a.ist} / ${a.budget} h` : `${String(a.ist).replace('.', ',')} / ${a.budget} h`}
            </T>
            <Balken x={442} y={y + 13} b={170} anteil={a.ist / a.budget} farbe={FARBE} h={4} />
          </g>
        );
      })}
      <line x1={442} x2={612} y1={330} y2={330} stroke={F.linie} />
      <T x={442} y={346} g={8.5} f={F.leise}>
        {s(en, 'Zusammen', 'Total')}
      </T>
      <T x={612} y={346} g={8.5} f={F.leise} anker="end" art="mono">
        {s(en, '11,5 / 15 h', '11.5 / 15 h')}
      </T>
      <Balken x={442} y={354} b={170} anteil={0.77} farbe={FARBE} h={6} />
      <T x={442} y={376} g={8} f={F.dim}>
        {s(en, 'Aus Terminen und erledigten Aufgaben', 'From appointments and finished tasks')}
      </T>
    </Fenster>
  );
}
