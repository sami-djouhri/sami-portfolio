import { F, Fenster, R, s, T, type AnsichtProps } from './kit';

/**
 * Lager, Startseite: Suche und „Einbuchen“ mit Strichcode, die Liste „Bald
 * ablaufend“ mit Platz und Frist, rechts die Bereiche mit ihrer eigenen Art
 * von Frist und die Plaetze als Raum, Regal, Fach. Erfundene Daten.
 */
const FARBE = '#4fd1c5';

type Paar = [string, string];
const BALD: { name: Paar; platz: Paar; frist: Paar; stufe: 0 | 1 | 2 | 3 }[] = [
  { name: ['Milch 1 l', 'Milk 1 l'], platz: ['Küche › Kühlschrank › Fach 2', 'Kitchen › Fridge › Shelf 2'], frist: ['abgelaufen', 'expired'], stufe: 0 },
  { name: ['Hustensaft', 'Cough syrup'], platz: ['Bad › Schrank › Fach 1', 'Bathroom › Cabinet › Shelf 1'], frist: ['abgelaufen', 'expired'], stufe: 0 },
  { name: ['Joghurt 500 g', 'Yogurt 500 g'], platz: ['Küche › Kühlschrank › Fach 1', 'Kitchen › Fridge › Shelf 1'], frist: ['morgen', 'tomorrow'], stufe: 1 },
  { name: ['Spinat 250 g', 'Spinach 250 g'], platz: ['Küche › Kühlschrank › Gemüsefach', 'Kitchen › Fridge › Crisper'], frist: ['2 Tage', '2 days'], stufe: 1 },
  { name: ['Feta 200 g', 'Feta 200 g'], platz: ['Küche › Kühlschrank › Fach 2', 'Kitchen › Fridge › Shelf 2'], frist: ['4 Tage', '4 days'], stufe: 2 },
  { name: ['Ibuprofen 400', 'Ibuprofen 400'], platz: ['Bad › Schrank › Fach 1', 'Bathroom › Cabinet › Shelf 1'], frist: ['3 Wochen', '3 weeks'], stufe: 3 },
  { name: ['Tomatensamen', 'Tomato seeds'], platz: ['Keller › Regal A › Kiste 4', 'Cellar › Rack A › Box 4'], frist: ['2 Monate', '2 months'], stufe: 3 },
];
const STUFE = [F.fehler, F.warnung, F.kupfer, F.dim];

const BEREICHE: { name: Paar; zahl: number; frist: Paar; farbe: string }[] = [
  { name: ['Lebensmittel', 'Food'], zahl: 214, frist: ['Mindesthaltbarkeit', 'Best before'], farbe: F.erfolg },
  { name: ['Hausapotheke', 'Medicine'], zahl: 38, frist: ['Verfallsdatum', 'Use by'], farbe: F.rosa },
  { name: ['Technik', 'Tech'], zahl: 61, frist: ['Garantie', 'Warranty'], farbe: F.blau },
  { name: ['Garten', 'Garden'], zahl: 27, frist: ['Keimfähigkeit', 'Germination'], farbe: F.salbei },
];

const PLAETZE: { tiefe: number; name: Paar; zahl?: number; offen?: boolean }[] = [
  { tiefe: 0, name: ['Küche', 'Kitchen'], offen: true },
  { tiefe: 1, name: ['Vorratsregal', 'Pantry rack'], offen: true },
  { tiefe: 2, name: ['Fach 1', 'Shelf 1'], zahl: 18 },
  { tiefe: 2, name: ['Fach 2', 'Shelf 2'], zahl: 24 },
  { tiefe: 1, name: ['Kühlschrank', 'Fridge'], zahl: 31 },
  { tiefe: 0, name: ['Keller', 'Cellar'] },
  { tiefe: 0, name: ['Bad', 'Bathroom'] },
];

function Strichcode({ x, y, h = 12, f = F.text }: { x: number; y: number; h?: number; f?: string }) {
  const striche = [1.5, 0.8, 0.8, 2, 0.8, 1.5, 0.8, 2, 0.8, 0.8, 1.5];
  let px = x;
  return (
    <g>
      {striche.map((b, i) => {
        const el = <rect key={i} x={px} y={y} width={b} height={h} fill={f} />;
        px += b + 0.7;
        return el;
      })}
    </g>
  );
}

export default function Lager({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  return (
    <Fenster
      titel={s(en, 'Lager', 'Stock')}
      farbe={FARBE}
      label={s(
        en,
        'Lager, Startseite: bald ablaufende Vorräte mit Platz und Frist, Bereiche, Plätze und der Knopf zum Einbuchen per Strichcode, erfundene Daten',
        'Stock, start page: supplies expiring soon with place and expiry, areas, places and the button to book in by barcode, invented data',
      )}
    >
      {/* Suche und Einbuchen */}
      <R x={16} y={68} b={368} h={24} r={12} f={F.flaeche2} rand={F.linie} />
      <circle cx={31} cy={79.5} r={4} fill="none" stroke={F.dim} strokeWidth={1.3} />
      <line x1={34} y1={82.5} x2={37} y2={85.5} stroke={F.dim} strokeWidth={1.3} />
      <T x={44} y={83.5} g={9.5} f={F.dim}>
        {s(en, 'Suchen: Name, Platz oder Strichcode', 'Search: name, place or barcode')}
      </T>
      <R x={512} y={68} b={112} h={24} r={12} f={FARBE} deckung={0.9} />
      <Strichcode x={530} y={74} f={F.grund} />
      <T x={558} y={84} g={10} f={F.grund} w={600}>
        {s(en, 'Einbuchen', 'Book in')}
      </T>
      <R x={396} y={68} b={108} h={24} r={12} f={F.flaeche} rand={F.linie} />
      <T x={450} y={84} g={9.5} f={F.leise} anker="middle">
        {s(en, 'Inventur', 'Stocktake')}
      </T>

      {/* Bald ablaufend */}
      <R x={16} y={102} b={368} h={282} r={10} f={F.flaeche} rand={F.linie} />
      <T x={30} y={123} g={12} w={500}>
        {s(en, 'Bald ablaufend', 'Expiring soon')}
      </T>
      <T x={370} y={123} g={8.5} f={F.dim} anker="end">
        {s(en, 'nächste 60 Tage', 'next 60 days')}
      </T>
      {BALD.map((z, i) => {
        const y = 132 + i * 31;
        return (
          <g key={z.name[0]}>
            {i ? <line x1={30} x2={370} y1={y} y2={y} stroke={F.linie} /> : null}
            <rect x={30} y={y + 7} width={3} height={18} rx={1.5} fill={STUFE[z.stufe]} />
            <T x={42} y={y + 15} g={10} w={500}>
              {w(z.name)}
            </T>
            <T x={42} y={y + 26} g={8} f={F.dim}>
              {w(z.platz)}
            </T>
            <T x={370} y={y + 19} g={9} f={STUFE[z.stufe]} anker="end" art="mono">
              {w(z.frist)}
            </T>
          </g>
        );
      })}
      <R x={30} y={354} b={168} h={20} r={10} f={F.fehler} deckung={0.14} />
      <T x={114} y={367.5} g={8.5} f={F.fehler} anker="middle" w={500}>
        {s(en, '2 Abgelaufene ausbuchen', 'Book out 2 expired items')}
      </T>

      {/* Bereiche */}
      <T x={396} y={116} g={9} f={F.dim} w={500}>
        {s(en, 'BEREICHE', 'AREAS')}
      </T>
      {BEREICHE.map((b, i) => {
        const x = 396 + (i % 2) * 116;
        const y = 122 + Math.floor(i / 2) * 50;
        return (
          <g key={b.name[0]}>
            <R x={x} y={y} b={112} h={44} r={8} f={F.flaeche} rand={F.linie} />
            <rect x={x + 10} y={y + 9} width={8} height={8} rx={2} fill={b.farbe} fillOpacity={0.85} />
            <T x={x + 24} y={y + 17} g={9.5} w={500}>
              {w(b.name)}
            </T>
            <T x={x + 102} y={y + 17} g={8.5} f={F.leise} anker="end" art="mono">
              {String(b.zahl)}
            </T>
            <T x={x + 10} y={y + 34} g={8} f={F.dim}>
              {w(b.frist)}
            </T>
          </g>
        );
      })}

      {/* Plaetze */}
      <R x={396} y={232} b={228} h={152} r={10} f={F.flaeche} rand={F.linie} />
      <T x={408} y={251} g={10} w={500}>
        {s(en, 'Plätze', 'Places')}
      </T>
      <T x={612} y={251} g={8} f={F.dim} anker="end">
        {s(en, 'Raum › Regal › Fach', 'Room › rack › shelf')}
      </T>
      {PLAETZE.map((p, i) => {
        const y = 268 + i * 14;
        const x = 412 + p.tiefe * 14;
        return (
          <g key={`${p.name[0]}-${i}`}>
            <T x={x} y={y} g={8} f={F.dim} art="mono">
              {p.zahl !== undefined ? '·' : p.offen ? '▾' : '▸'}
            </T>
            <T x={x + 10} y={y} g={9} f={p.tiefe === 0 ? F.text : F.leise} w={p.tiefe === 0 ? 500 : 400}>
              {w(p.name)}
            </T>
            {p.zahl !== undefined ? (
              <T x={612} y={y} g={8.5} f={F.dim} anker="end" art="mono">
                {String(p.zahl)}
              </T>
            ) : null}
          </g>
        );
      })}
      <R x={408} y={362} b={92} h={14} r={7} f={FARBE} deckung={0.16} />
      <T x={454} y={372} g={8} f={FARBE} anker="middle">
        {s(en, 'Etikett drucken', 'Print label')}
      </T>
    </Fenster>
  );
}
