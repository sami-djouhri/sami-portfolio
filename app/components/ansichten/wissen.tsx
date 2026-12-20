import { F, Fenster, R, s, T, type AnsichtProps } from './kit';

/**
 * Wissen: ein Feld zum Fragen, darunter die kurze Antwort mit Belegziffern
 * (ein Satz ohne Beleg ist als solcher markiert) und die Treffer mit ihrer
 * Quelle im Haus. Rechts oben der Schalter Survival. Erfundene Inhalte.
 */
const FARBE = '#ffe066';

type Paar = [string, string];
const TREFFER: { nr: number; titel: Paar; quelle: Paar; auszug: Paar; farbe: string }[] = [
  {
    nr: 1,
    titel: ['Trinkwasservorrat', 'Drinking water supply'],
    quelle: ['Lexikon', 'Encyclopedia'],
    auszug: ['… in sauberen, lichtdichten Behältern rund sechs Monate haltbar …', '… keeps for about six months in clean, opaque containers …'],
    farbe: F.himmel,
  },
  {
    nr: 2,
    titel: ['Wasser lagern und aufbereiten', 'Storing and treating water'],
    quelle: ['Anleitungen', 'Guides'],
    auszug: ['… nach Ablauf austauschen oder vor dem Trinken abkochen …', '… replace it after that or boil it before drinking …'],
    farbe: F.erfolg,
  },
  {
    nr: 3,
    titel: ['Handbuch Vorratshaltung, Kapitel 4', 'Pantry handbook, chapter 4'],
    quelle: ['Bücher', 'Books'],
    auszug: ['… Kanister aus lebensmittelechtem Kunststoff heiß ausspülen …', '… rinse food-grade plastic canisters with hot water …'],
    farbe: F.kupfer,
  },
];

function Ziffer({ n }: { n: number }) {
  return (
    <tspan fill={FARBE} fontSize={8.5} dy={-3}>
      {` [${n}]`}
      <tspan dy={3}> </tspan>
    </tspan>
  );
}

export default function Wissen({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  return (
    <Fenster
      titel={s(en, 'Wissen', 'Knowledge')}
      farbe={FARBE}
      label={s(
        en,
        'Wissen: eine Frage, die kurze Antwort mit Belegziffern und die Treffer mit ihren Quellen im Haus, erfundene Inhalte',
        'Knowledge: a question, the short answer with source numbers and the hits with their sources at home, invented content',
      )}
    >
      {/* Fragefeld */}
      <R x={16} y={68} b={510} h={32} r={16} f={F.flaeche2} rand={FARBE} />
      <circle cx={36} cy={83.5} r={5} fill="none" stroke={F.leise} strokeWidth={1.4} />
      <line x1={39.5} y1={87} x2={43} y2={90.5} stroke={F.leise} strokeWidth={1.4} />
      <T x={52} y={88} g={12}>
        {s(en, 'Wie lange hält Wasser im Kanister?', 'How long does water keep in a canister?')}
      </T>
      <rect x={en ? 276 : 248} y={77} width={1.2} height={14} fill={FARBE} />
      {/* Survival-Schalter */}
      <R x={538} y={74} b={86} h={20} r={10} f={F.flaeche} rand={F.linie} />
      <rect x={546} y={79} width={18} height={10} rx={5} fill={F.flaeche2} stroke={F.linieStark} />
      <circle cx={551} cy={84} r={3.2} fill={F.dim} />
      <T x={570} y={87.5} g={9} f={F.leise}>
        Survival
      </T>

      {/* Antwort */}
      <R x={16} y={112} b={608} h={118} r={10} f={F.flaeche} rand={F.linie} />
      <rect x={16} y={112} width={3} height={118} rx={1.5} fill={FARBE} />
      <T x={32} y={132} g={9} f={F.dim} w={500}>
        {s(en, 'ANTWORT', 'ANSWER')}
      </T>
      <T x={608} y={132} g={8.5} f={F.dim} anker="end">
        {s(en, 'belegt aus dem Haus · ohne Internet', 'sourced at home · no internet')}
      </T>
      <T x={32} y={156} g={11}>
        {s(en, 'Leitungswasser hält in einem sauberen, dunkel gelagerten Kanister etwa sechs Monate.', 'Tap water keeps for about six months in a clean canister stored in the dark.')}
        <Ziffer n={1} />
      </T>
      <T x={32} y={175} g={11}>
        {s(en, 'Danach austauschen oder vor dem Trinken abkochen.', 'After that, replace it or boil it before drinking.')}
        <Ziffer n={2} />
      </T>
      <T x={32} y={194} g={11}>
        {s(en, 'Kanister aus lebensmittelechtem Kunststoff vor dem Befüllen heiß ausspülen.', 'Rinse food-grade plastic canisters with hot water before filling.')}
        <Ziffer n={3} />
      </T>
      <T x={32} y={216} g={11} f={F.dim}>
        {s(en, 'Kühl gelagert hält es oft länger.', 'Stored cool, it often keeps longer.')}
      </T>
      <R x={en ? 206 : 194} y={205} b={en ? 64 : 76} h={15} r={7.5} f="none" rand={F.linieStark} />
      <T x={en ? 238 : 232} y={215.5} g={8} f={F.dim} anker="middle">
        {s(en, 'nicht belegt', 'no source')}
      </T>

      {/* Treffer */}
      <T x={16} y={252} g={9} f={F.dim} w={500}>
        {s(en, 'TREFFER', 'HITS')}
      </T>
      {[s(en, 'alle', 'all'), s(en, 'Lexikon', 'Encyclopedia'), s(en, 'Anleitungen', 'Guides'), s(en, 'Bücher', 'Books'), s(en, 'Rezepte', 'Recipes')].map((c, i, alle) => {
        const vor = alle.slice(0, i).reduce((a, t) => a + t.length * 4.6 + 22, 0);
        return (
          <g key={c}>
            <R x={340 + vor} y={240} b={c.length * 4.6 + 16} h={16} r={8} f={i === 0 ? FARBE : F.flaeche} deckung={i === 0 ? 0.2 : 1} />
            <T x={340 + vor + (c.length * 4.6 + 16) / 2} y={251} g={8} f={i === 0 ? F.text : F.dim} anker="middle">
              {c}
            </T>
          </g>
        );
      })}
      {TREFFER.map((t, i) => {
        const y = 262 + i * 42;
        return (
          <g key={t.nr}>
            <R x={16} y={y} b={608} h={38} r={8} f={F.flaeche} />
            <T x={30} y={y + 16} g={9} f={FARBE} art="mono" w={500}>
              {`[${t.nr}]`}
            </T>
            <T x={52} y={y + 16} g={10.5} w={500}>
              {w(t.titel)}
            </T>
            <T x={52} y={y + 30} g={8.5} f={F.dim}>
              {w(t.auszug)}
            </T>
            <R x={612 - w(t.quelle).length * 5 - 16} y={y + 11} b={w(t.quelle).length * 5 + 16} h={16} r={8} f={t.farbe} deckung={0.16} />
            <T x={612 - (w(t.quelle).length * 5 + 16) / 2} y={y + 22} g={8.5} f={t.farbe} anker="middle">
              {w(t.quelle)}
            </T>
          </g>
        );
      })}
    </Fenster>
  );
}
