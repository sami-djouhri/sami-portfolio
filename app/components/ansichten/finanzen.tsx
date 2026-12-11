import { breite, F, Fenster, R, s, T, type AnsichtProps } from './kit';

/**
 * Finanzen, Seite „Lage“: was Aufmerksamkeit braucht (Kuendigungsfristen),
 * Budgets je Kategorie mit Ober- und Untergrenze und die Vermoegensprognose
 * als Korridor ueber zehn Jahre mit einem Was-waere-wenn. Erfundene Zahlen.
 */
const FARBE = '#9ad17a';

type Paar = [string, string];
const HINWEISE: { text: Paar; info: Paar; farbe: string }[] = [
  { text: ['Fitnessstudio kündigen?', 'Cancel the gym?'], info: ['Frist 31.12. · noch 22 Tage', 'notice by Dec 31 · 22 days left'], farbe: F.warnung },
  { text: ['Handyvertrag verlängert sich', 'Phone contract renews'], info: ['am 15.02. · Frist 15.01.', 'on Feb 15 · notice by Jan 15'], farbe: F.kupfer },
  { text: ['Freizeit über dem Budget', 'Leisure over budget'], info: ['118 % · noch 22 Tage im Monat', '118 % · 22 days left this month'], farbe: F.fehler },
];
const BUDGETS: { name: Paar; ist: number; max: number; min?: number }[] = [
  { name: ['Lebensmittel', 'Groceries'], ist: 316, max: 400 },
  { name: ['Wohnen', 'Housing'], ist: 890, max: 900 },
  { name: ['Mobilität', 'Transport'], ist: 74, max: 120 },
  { name: ['Freizeit', 'Leisure'], ist: 142, max: 120 },
  { name: ['Kleidung', 'Clothing'], ist: 38, max: 80 },
  { name: ['Rücklage', 'Savings'], ist: 250, max: 400, min: 200 },
];

function euro(n: number, en?: boolean): string {
  const t = String(n).replace(/\B(?=(\d{3})+$)/g, en ? ',' : '.');
  return en ? `€${t}` : `${t} €`;
}

export default function Finanzen({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  // Prognose: Tausend Euro je Jahr, 0 bis 10
  const jahre = Array.from({ length: 11 }, (_, t) => t);
  const mitte = (t: number) => 24 + 7.2 * t;
  const breiteK = (t: number) => 3.2 * Math.pow(t, 1.25);
  const wennDann = (t: number) => mitte(t) + 1.25 * t;
  const unter = s(en, 'Dezember · Überschuss bisher', 'December · surplus so far');
  const kx = 16 + breite(s(en, 'Lage', 'Situation'), 13) * 0.9 + 10;
  const gx0 = 366;
  const gx1 = 608;
  const gy0 = 334;
  const gy1 = 148;
  const px = (t: number) => gx0 + ((gx1 - gx0) * t) / 10;
  const py = (v: number) => gy0 - ((gy0 - gy1) * v) / 150;
  const oben = jahre.map((t) => `${px(t)},${py(mitte(t) + breiteK(t))}`);
  const unten = jahre.map((t) => `${px(t)},${py(mitte(t) - breiteK(t))}`).reverse();
  const linie = (f: (t: number) => number) => jahre.map((t, i) => `${i ? 'L' : 'M'}${px(t)} ${py(f(t))}`).join(' ');
  return (
    <Fenster
      titel={s(en, 'Finanzen', 'Finances')}
      farbe={FARBE}
      label={s(
        en,
        'Finanzen, Seite Lage: Kündigungsfristen, Budgets je Kategorie und eine Vermögensprognose als Korridor über zehn Jahre, erfundene Zahlen',
        'Finances, situation page: notice periods, budgets per category and a wealth forecast as a corridor over ten years, invented figures',
      )}
    >
      <T x={16} y={81} g={13} w={500}>
        {s(en, 'Lage', 'Situation')}
      </T>
      <T x={kx} y={81} g={9} f={F.dim}>
        {unter}
      </T>
      <T x={kx + breite(unter, 9) * 0.86 + 4} y={81} g={9} f={FARBE} art="mono" w={500}>
        {`+${euro(412, en)}`}
      </T>

      {/* Braucht Aufmerksamkeit */}
      <R x={16} y={92} b={304} h={110} r={10} f={F.flaeche} rand={F.linie} />
      <T x={28} y={110} g={10} w={500}>
        {s(en, 'Braucht Aufmerksamkeit', 'Needs attention')}
      </T>
      {HINWEISE.map((h, i) => {
        const y = 118 + i * 27;
        return (
          <g key={h.text[0]}>
            <rect x={28} y={y + 3} width={3} height={20} rx={1.5} fill={h.farbe} />
            <T x={38} y={y + 12} g={9.5} w={500}>
              {w(h.text)}
            </T>
            <T x={38} y={y + 23} g={8} f={F.dim}>
              {w(h.info)}
            </T>
          </g>
        );
      })}

      {/* Budgets */}
      <R x={16} y={210} b={304} h={174} r={10} f={F.flaeche} rand={F.linie} />
      <T x={28} y={228} g={10} w={500}>
        {s(en, 'Budgets', 'Budgets')}
      </T>
      <T x={308} y={228} g={8} f={F.dim} anker="end">
        {s(en, 'Rest wird angespart', 'leftovers are saved up')}
      </T>
      {BUDGETS.map((b, i) => {
        const y = 238 + i * 22;
        const bx = 120;
        const bb = 120;
        const anteil = b.ist / b.max;
        const farbe = anteil > 1 ? F.fehler : anteil > 0.95 ? F.warnung : FARBE;
        return (
          <g key={b.name[0]}>
            <T x={28} y={y + 10} g={9} f={F.leise}>
              {w(b.name)}
            </T>
            <rect x={bx} y={y + 4} width={bb} height={6} rx={3} fill={F.flaeche2} />
            <rect x={bx} y={y + 4} width={Math.min(bb, bb * anteil)} height={6} rx={3} fill={farbe} />
            {b.min ? <rect x={bx + (bb * b.min) / b.max - 0.75} y={y + 1} width={1.5} height={12} fill={F.leise} /> : null}
            <T x={308} y={y + 10} g={8.5} f={anteil > 1 ? F.fehler : F.dim} anker="end" art="mono">
              {`${b.ist} / ${b.max}`}
            </T>
          </g>
        );
      })}
      <T x={28} y={378} g={8} f={F.dim}>
        {s(en, 'Strich: Untergrenze · Euro im Monat', 'tick: lower limit · euros per month')}
      </T>

      {/* Prognose */}
      <R x={332} y={92} b={292} h={292} r={10} f={F.flaeche} rand={F.linie} />
      <T x={344} y={110} g={10} w={500}>
        {s(en, 'Vermögensprognose', 'Wealth forecast')}
      </T>
      {['1', '3', '5', '10'].map((j, i) => (
        <g key={j}>
          <R x={516 + i * 26} y={100} b={22} h={15} r={7.5} f={i === 3 ? FARBE : F.flaeche2} deckung={i === 3 ? 0.25 : 1} />
          <T x={527 + i * 26} y={110.5} g={8} f={i === 3 ? F.text : F.dim} anker="middle" art="mono">
            {`${j}${s(en, 'J', 'y')}`}
          </T>
        </g>
      ))}
      <T x={344} y={126} g={8} f={F.dim}>
        {s(en, 'Korridor aus Sparrate, Depot und Schwankung', 'Corridor from savings rate, portfolio and swings')}
      </T>
      {[0, 50, 100, 150].map((v) => (
        <g key={v}>
          <line x1={gx0} x2={gx1} y1={py(v)} y2={py(v)} stroke={F.linie} />
          <T x={gx0 - 6} y={py(v) + 3} g={7.5} f={F.dim} anker="end" art="mono">
            {v ? s(en, `${v}k`, `${v}k`) : '0'}
          </T>
        </g>
      ))}
      <polygon points={[...oben, ...unten].join(' ')} fill={FARBE} fillOpacity={0.16} />
      <path d={linie((t) => mitte(t) + breiteK(t))} fill="none" stroke={FARBE} strokeOpacity={0.5} />
      <path d={linie((t) => mitte(t) - breiteK(t))} fill="none" stroke={FARBE} strokeOpacity={0.5} />
      <path d={linie(mitte)} fill="none" stroke={FARBE} strokeWidth={1.8} />
      <path d={linie(wennDann)} fill="none" stroke={F.akzent} strokeWidth={1.4} strokeDasharray="4 3" />
      <circle cx={px(0)} cy={py(24)} r={3} fill={FARBE} />
      {[0, 2, 4, 6, 8, 10].map((t) => (
        <T key={t} x={px(t)} y={gy0 + 14} g={7.5} f={F.dim} anker="middle" art="mono">
          {String(2026 + t)}
        </T>
      ))}
      <T x={px(10) - 4} y={py(mitte(10) + breiteK(10)) - 6} g={8} f={F.leise} anker="end" art="mono">
        {euro(Math.round(mitte(10) + breiteK(10)) * 1000, en)}
      </T>
      <T x={px(10) - 4} y={py(mitte(10) - breiteK(10)) + 14} g={8} f={F.leise} anker="end" art="mono">
        {euro(Math.round(mitte(10) - breiteK(10)) * 1000, en)}
      </T>
      <line x1={346} x2={360} y1={368} y2={368} stroke={FARBE} strokeWidth={1.8} />
      <T x={365} y={371} g={8} f={F.dim}>
        {s(en, 'mittlerer Weg', 'middle path')}
      </T>
      <line x1={446} x2={460} y1={368} y2={368} stroke={F.akzent} strokeWidth={1.4} strokeDasharray="4 3" />
      <T x={465} y={371} g={8} f={F.dim}>
        {s(en, 'was wäre, wenn +100 € im Monat', 'what if +€100 a month')}
      </T>
    </Fenster>
  );
}
