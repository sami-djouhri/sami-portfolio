import { Balken, F, Fenster, Punkt, R, s, T, type AnsichtProps } from './kit';

/**
 * MealPrep: Wochenplan Mo bis So mit drei Mahlzeiten je Tag, Kalorien und
 * Eiweiss gegen das Tagesziel, ein Tausch mit Vorschlaegen (was fehlt) und
 * rechts „Was muss diese Woche weg?“ aus dem Lager. Erfundene Daten.
 */
const FARBE = '#ff7a00';

type Paar = [string, string];
type Mahlzeit = { name: Paar; kcal: number; ok?: boolean; tausch?: boolean };
const TAGE: { tag: Paar; m: Mahlzeit[]; eiweiss: number }[] = [
  { tag: ['Mo 7', 'Mon 7'], eiweiss: 132, m: [
    { name: ['Haferbrei', 'Porridge'], kcal: 520, ok: true },
    { name: ['Linsendal', 'Lentil dal'], kcal: 680, ok: true },
    { name: ['Ofenlachs', 'Salmon'], kcal: 760, ok: true },
  ] },
  { tag: ['Di 8', 'Tue 8'], eiweiss: 118, m: [
    { name: ['Müsli', 'Muesli'], kcal: 480, ok: true },
    { name: ['Wraps', 'Wraps'], kcal: 640, ok: true },
    { name: ['Chili', 'Chili'], kcal: 820, ok: true },
  ] },
  { tag: ['Mi 9', 'Wed 9'], eiweiss: 96, m: [
    { name: ['Eier', 'Eggs'], kcal: 450, ok: true },
    { name: ['Gnocchi', 'Gnocchi'], kcal: 710 },
    { name: ['Frittata', 'Frittata'], kcal: 620, tausch: true },
  ] },
  { tag: ['Do 10', 'Thu 10'], eiweiss: 141, m: [
    { name: ['Haferbrei', 'Porridge'], kcal: 520 },
    { name: ['Reisbowl', 'Rice bowl'], kcal: 610 },
    { name: ['Curry', 'Curry'], kcal: 740 },
  ] },
  { tag: ['Fr 11', 'Fri 11'], eiweiss: 104, m: [
    { name: ['Joghurt', 'Yogurt'], kcal: 430 },
    { name: ['Wraps', 'Wraps'], kcal: 640 },
    { name: ['Pizza', 'Pizza'], kcal: 900 },
  ] },
  { tag: ['Sa 12', 'Sat 12'], eiweiss: 88, m: [
    { name: ['Waffeln', 'Waffles'], kcal: 560 },
    { name: ['Suppe', 'Soup'], kcal: 520 },
    { name: ['Kürbis', 'Pumpkin'], kcal: 680 },
  ] },
  { tag: ['So 13', 'Sun 13'], eiweiss: 110, m: [
    { name: ['Brunch', 'Brunch'], kcal: 900 },
    { name: ['Salat', 'Salad'], kcal: 450 },
    { name: ['Risotto', 'Risotto'], kcal: 720 },
  ] },
];
const ZIEL_KCAL = 2300;
const ZIEL_EIWEISS = 140;
const WEG: { name: Paar; frist: Paar; plan: Paar; imPlan: boolean }[] = [
  { name: ['Spinat', 'Spinach'], frist: ['2 Tage', '2 days'], plan: ['im Plan: Mi Mittag', 'in plan: Wed lunch'], imPlan: true },
  { name: ['Joghurt', 'Yogurt'], frist: ['3 Tage', '3 days'], plan: ['im Plan: Fr früh', 'in plan: Fri breakfast'], imPlan: true },
  { name: ['Feta', 'Feta'], frist: ['4 Tage', '4 days'], plan: ['im Plan: So Mittag', 'in plan: Sun lunch'], imPlan: true },
  { name: ['Paprika', 'Peppers'], frist: ['5 Tage', '5 days'], plan: ['noch nicht im Plan', 'not in the plan yet'], imPlan: false },
];

function zahl(n: number, en?: boolean): string {
  const t = String(n);
  return t.length > 3 ? `${t.slice(0, -3)}${en ? ',' : '.'}${t.slice(-3)}` : t;
}

export default function MealPrep({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  const x0 = 16;
  const sp = 61;
  const zb = 58;
  return (
    <Fenster
      titel="MealPrep"
      farbe={FARBE}
      label={s(
        en,
        'MealPrep: Wochenplan mit Mahlzeiten, Kalorien und Eiweiß je Tag gegen das Ziel, dazu Vorräte, die diese Woche weg müssen, erfundene Daten',
        'MealPrep: weekly plan with meals, calories and protein per day against the target, plus supplies that have to go this week, invented data',
      )}
    >
      <T x={16} y={81} g={13} w={500}>
        {s(en, 'Woche 50', 'Week 50')}
      </T>
      <T x={84} y={81} g={9} f={F.dim}>
        {s(en, '7. bis 13. Dezember · 7 von 21 bestätigt', 'December 7 to 13 · 7 of 21 confirmed')}
      </T>

      {TAGE.map((d, i) => {
        const x = x0 + i * sp;
        const summe = d.m.reduce((a, b) => a + b.kcal, 0);
        return (
          <g key={d.tag[0]}>
            <T x={x + 4} y={102} g={9} f={i === 2 ? FARBE : F.dim} w={i === 2 ? 500 : 400}>
              {w(d.tag)}
            </T>
            {d.m.map((m, j) => {
              const y = 108 + j * 32;
              return (
                <g key={j}>
                  <R x={x} y={y} b={zb} h={29} r={5} f={m.tausch ? F.flaeche2 : F.flaeche} rand={m.tausch ? FARBE : undefined} />
                  {m.ok ? <Punkt x={x + 51} y={y + 7} f={FARBE} r={2.2} /> : <circle cx={x + 51} cy={y + 7} r={2.2} fill="none" stroke={F.linieStark} />}
                  <T x={x + 5} y={y + 13} g={8} w={500}>
                    {w(m.name)}
                  </T>
                  <T x={x + 5} y={y + 24} g={7.5} f={F.dim} art="mono">
                    {`${m.kcal} kcal`}
                  </T>
                </g>
              );
            })}
            <T x={x + 4} y={234} g={8.5} f={F.leise} art="mono">
              {zahl(summe, en)}
            </T>
            <Balken x={x} y={239} b={zb - 4} anteil={summe / ZIEL_KCAL} farbe={summe > ZIEL_KCAL ? F.warnung : FARBE} h={5} />
            <T x={x + 4} y={272} g={8.5} f={F.leise} art="mono">
              {`${d.eiweiss} g`}
            </T>
            <Balken x={x} y={277} b={zb - 4} anteil={d.eiweiss / ZIEL_EIWEISS} farbe={F.erfolg} h={5} />
          </g>
        );
      })}
      <T x={16} y={219} g={8} f={F.dim} w={500}>
        {s(en, `KALORIEN · ZIEL ${zahl(ZIEL_KCAL)} KCAL`, `CALORIES · TARGET ${zahl(ZIEL_KCAL, true)} KCAL`)}
      </T>
      <T x={16} y={257} g={8} f={F.dim} w={500}>
        {s(en, `EIWEISS · ZIEL ${ZIEL_EIWEISS} G`, `PROTEIN · TARGET ${ZIEL_EIWEISS} G`)}
      </T>

      {/* Tausch mit Vorschlaegen */}
      <line x1={16} x2={443} y1={294} y2={294} stroke={F.linie} />
      <T x={16} y={312} g={10} w={500}>
        {s(en, 'Mittwochabend tauschen', 'Swap Wednesday dinner')}
      </T>
      <T x={443} y={312} g={8.5} f={F.dim} anker="end">
        {s(en, 'passend zu Ziel und Vorrat', 'matching target and stock')}
      </T>
      {[
        { name: s(en, 'Spinat-Omelett', 'Spinach omelette'), info: s(en, '540 kcal · 38 g Eiweiß', '540 kcal · 38 g protein'), fehlt: s(en, 'fehlt nichts', 'nothing missing'), ok: true },
        { name: s(en, 'Bohnenpfanne', 'Bean skillet'), info: s(en, '610 kcal · 34 g Eiweiß', '610 kcal · 34 g protein'), fehlt: s(en, 'fehlt: Kidneybohnen', 'missing: kidney beans'), ok: false },
      ].map((v, i) => (
        <g key={v.name}>
          <R x={16 + i * 216} y={320} b={211} h={44} r={8} f={F.flaeche} rand={F.linie} />
          <T x={28 + i * 216} y={338} g={10} w={500}>
            {v.name}
          </T>
          <T x={28 + i * 216} y={354} g={8.5} f={F.dim}>
            {v.info}
          </T>
          <T x={215 + i * 216} y={354} g={8.5} f={v.ok ? F.erfolg : F.warnung} anker="end">
            {v.fehlt}
          </T>
        </g>
      ))}
      <Punkt x={20} y={380} f={FARBE} r={2.2} />
      <T x={27} y={383} g={8} f={F.dim}>
        {s(en, 'bestätigt', 'confirmed')}
      </T>
      <circle cx={80} cy={380} r={2.2} fill="none" stroke={F.linieStark} />
      <T x={87} y={383} g={8} f={F.dim}>
        {s(en, 'offen', 'open')}
      </T>

      {/* Was muss weg */}
      <R x={456} y={68} b={168} h={316} r={10} f={F.flaeche} rand={F.linie} />
      <T x={468} y={88} g={10} w={500}>
        {s(en, 'Was muss diese Woche weg?', 'What has to go this week?')}
      </T>
      <T x={468} y={101} g={8} f={F.dim}>
        {s(en, 'aus dem Lager, nach Frist', 'from Stock, by expiry')}
      </T>
      {WEG.map((v, i) => {
        const y = 110 + i * 38;
        return (
          <g key={v.name[0]}>
            <R x={464} y={y} b={152} h={34} r={6} f={F.flaeche2} />
            <T x={472} y={y + 14} g={9.5} w={500}>
              {w(v.name)}
            </T>
            <T x={608} y={y + 14} g={8.5} f={i === 0 ? F.fehler : F.warnung} anker="end" art="mono">
              {w(v.frist)}
            </T>
            <T x={472} y={y + 27} g={8} f={v.imPlan ? F.dim : FARBE}>
              {w(v.plan)}
            </T>
          </g>
        );
      })}
      <line x1={468} x2={612} y1={272} y2={272} stroke={F.linie} />
      <T x={468} y={290} g={9} f={F.leise} w={500}>
        {s(en, 'Profil', 'Profile')}
      </T>
      <T x={468} y={305} g={8.5} f={F.dim}>
        {s(en, `${zahl(ZIEL_KCAL)} kcal · ${ZIEL_EIWEISS} g Eiweiß am Tag`, `${zahl(ZIEL_KCAL, true)} kcal · ${ZIEL_EIWEISS} g protein a day`)}
      </T>
      <T x={468} y={319} g={8.5} f={F.dim}>
        {s(en, 'nie: Nüsse, Koriander', 'never: nuts, coriander')}
      </T>
      <R x={468} y={346} b={144} h={24} r={12} f={FARBE} deckung={0.2} />
      <T x={540} y={361.5} g={9} anker="middle" w={500}>
        {s(en, 'Einkaufsliste aus dem Plan', 'Shopping list from plan')}
      </T>
    </Fenster>
  );
}
