import type { ReactElement } from 'react';

import { F, Haken, R, s, T, Telefon, TelefonReiter, type AnsichtProps } from './kit';

/**
 * Einkaufsliste am Telefon: Eingabe mit Menge, Zeilen nach Warengruppe, je
 * Zeile ein geschaetzter Preis und der guenstigste Laden, Herkunft der Zeile
 * (Lager, MealPrep), unten „Im Korb“. Erfundene Daten.
 */
const FARBE = '#ffe14d';

type Paar = [string, string];
const GRUPPEN: { name: Paar; zeilen: { text: Paar; preis: string; laden: Paar; quelle?: Paar; an?: boolean }[] }[] = [
  {
    name: ['Obst und Gemüse', 'Fruit and veg'],
    zeilen: [
      { text: ['1 kg Äpfel', '1 kg apples'], preis: '2,49 €', laden: ['Laden A', 'Shop A'], quelle: ['MealPrep', 'MealPrep'] },
      { text: ['3 Paprika', '3 peppers'], preis: '1,99 €', laden: ['Laden B', 'Shop B'], quelle: ['MealPrep', 'MealPrep'] },
    ],
  },
  {
    name: ['Kühlregal', 'Chilled'],
    zeilen: [
      { text: ['2 Milch', '2 milk'], preis: '2,18 €', laden: ['Laden A', 'Shop A'], quelle: ['Lager', 'Stock'] },
      { text: ['500 g Quark', '500 g quark'], preis: '1,29 €', laden: ['Laden A', 'Shop A'], quelle: ['Lager', 'Stock'] },
      { text: ['Butter', 'Butter'], preis: '2,29 €', laden: ['Laden C', 'Shop C'], an: true },
    ],
  },
  {
    name: ['Vorrat', 'Pantry'],
    zeilen: [
      { text: ['1 kg Haferflocken', '1 kg oats'], preis: '1,49 €', laden: ['Laden B', 'Shop B'], quelle: ['Lager', 'Stock'] },
    ],
  },
];

export default function Einkaufsliste({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  let y = 132;
  const zeilen: ReactElement[] = [];
  for (const g of GRUPPEN) {
    zeilen.push(
      <T key={g.name[0]} x={30} y={y + 12} g={9} f={F.dim} w={500}>
        {w(g.name).toUpperCase()}
      </T>,
    );
    y += 20;
    for (const z of g.zeilen) {
      zeilen.push(
        <g key={z.text[0]} opacity={z.an ? 0.45 : 1}>
          <R x={24} y={y} b={252} h={36} r={8} f={F.flaeche} />
          <Haken x={34} y={y + 12} an={z.an} farbe={FARBE} />
          <T x={56} y={y + 15} g={11} w={500}>
            {w(z.text)}
          </T>
          <T x={56} y={y + 28} g={8.5} f={F.dim}>
            {z.quelle ? `${s(en, 'aus', 'from')} ${w(z.quelle)} · ` : ''}
            {w(z.laden)}
          </T>
          <T x={266} y={y + 22} g={10} f={F.leise} anker="end" art="mono">
            {en ? `€${z.preis.replace(' €', '').replace(',', '.')}` : z.preis}
          </T>
        </g>,
      );
      y += 40;
    }
    y += 4;
  }
  return (
    <Telefon
      titel={s(en, 'Einkaufsliste', 'Shopping list')}
      farbe={FARBE}
      label={s(en, 'Einkaufsliste am Telefon nach Warengruppen, mit geschätztem Preis je Zeile, erfundene Daten', 'Shopping list on the phone by aisle, with an estimated price per line, invented data')}
    >
      <R x={24} y={94} b={252} h={30} r={15} f={F.flaeche2} rand={F.linie} />
      <T x={40} y={113} g={10} f={F.dim}>
        {s(en, '2 Milch, 500 g Hack …', '2 milk, 500 g mince …')}
      </T>
      {zeilen}
      <R x={24} y={482} b={252} h={28} r={8} f={FARBE} deckung={0.14} />
      <T x={36} y={500} g={9.5} f={F.leise}>
        {s(en, 'Budget Lebensmittel', 'Food budget')}
      </T>
      <T x={264} y={500} g={9.5} f={FARBE} anker="end" art="mono" w={500}>
        {s(en, 'noch 84 €', '€84 left')}
      </T>
      <TelefonReiter reiter={en ? ['List', 'In basket', 'Shops'] : ['Liste', 'Im Korb', 'Läden']} aktiv={0} farbe={FARBE} />
    </Telefon>
  );
}
