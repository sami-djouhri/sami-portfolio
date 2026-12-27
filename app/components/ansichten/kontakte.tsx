import type { ReactElement } from 'react';

import { breite, F, Kopfbild, R, s, T, Telefon, TelefonReiter, type AnsichtProps } from './kit';

/**
 * Kontakte am Telefon: oben Geburtstage und Jahrestage der nächsten 30 Tage,
 * Filter nach Gruppe, darunter die Liste mit Initialen. Erfundene Personen.
 */
const FARBE = '#ff8fa3';

type Paar = [string, string];

const ANLAESSE: { kuerzel: string; name: string | Paar; was: Paar; datum: Paar; bald: Paar; farbe: string }[] = [
  { kuerzel: 'JB', name: 'Jonas Beispiel', was: ['Geburtstag, wird 34', 'Birthday, turns 34'], datum: ['12.12.', 'Dec 12'], bald: ['in 3 Tagen', 'in 3 days'], farbe: F.blau },
  { kuerzel: 'EM', name: ['Erika und Max Muster', 'Erika and Max Muster'], was: ['Hochzeitstag, 10 Jahre', 'Wedding anniversary, 10 years'], datum: ['20.12.', 'Dec 20'], bald: ['in 11 Tagen', 'in 11 days'], farbe: FARBE },
  { kuerzel: 'LP', name: 'Lena Probe', was: ['Geburtstag, wird 29', 'Birthday, turns 29'], datum: ['02.01.', 'Jan 2'], bald: ['in 24 Tagen', 'in 24 days'], farbe: F.tuerkis },
];

const GRUPPEN: Paar[] = [
  ['Alle', 'All'],
  ['Familie', 'Family'],
  ['Freunde', 'Friends'],
  ['Arbeit', 'Work'],
];

const LISTE: { buchstabe: string; leute: { kuerzel: string; name: string; gruppe: Paar; ort: string; farbe: string }[] }[] = [
  { buchstabe: 'B', leute: [{ kuerzel: 'JB', name: 'Jonas Beispiel', gruppe: ['Familie', 'Family'], ort: 'Musterstadt', farbe: F.blau }] },
  {
    buchstabe: 'M',
    leute: [
      { kuerzel: 'EM', name: 'Erika Muster', gruppe: ['Freunde', 'Friends'], ort: 'Musterstadt', farbe: FARBE },
      { kuerzel: 'MM', name: 'Max Muster', gruppe: ['Freunde', 'Friends'], ort: 'Musterstadt', farbe: F.kupfer },
    ],
  },
  {
    buchstabe: 'P',
    leute: [
      { kuerzel: 'PP', name: 'Paul Platzhalter', gruppe: ['Arbeit', 'Work'], ort: 'Beispielheim', farbe: F.violett },
      { kuerzel: 'LP', name: 'Lena Probe', gruppe: ['Familie', 'Family'], ort: 'Neudorf', farbe: F.tuerkis },
    ],
  },
];

/** Kleiner Hörer als Strichsymbol. */
function Hoerer({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} q0 8 8 8 l2 -2.5 l-2.8 -2.2 l-1.6 1.4 q-2.6 -1.2 -3.6 -3.6 l1.4 -1.6 l-2.2 -2.8 z`}
      fill="none"
      stroke={F.leise}
      strokeWidth={1.1}
      strokeLinejoin="round"
    />
  );
}

export default function Kontakte({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);

  let y = 296;
  const zeilen: ReactElement[] = [];
  for (const g of LISTE) {
    zeilen.push(
      <T key={g.buchstabe} x={30} y={y + 10} g={9} f={F.dim} w={600} art="mono">
        {g.buchstabe}
      </T>,
    );
    y += 15;
    for (const p of g.leute) {
      zeilen.push(
        <g key={p.name}>
          <Kopfbild x={42} y={y + 15} r={13} text={p.kuerzel} farbe={p.farbe} />
          <T x={64} y={y + 13} g={11} w={500}>
            {p.name}
          </T>
          <T x={64} y={y + 26} g={8.5} f={F.dim}>
            {`${w(p.gruppe)} · ${p.ort}`}
          </T>
          <Hoerer x={258} y={y + 9} />
          {g.leute.indexOf(p) < g.leute.length - 1 ? <line x1={64} x2={276} y1={y + 33} y2={y + 33} stroke={F.linie} /> : null}
        </g>,
      );
      y += 35;
    }
  }

  let gx = 24;
  const chips: ReactElement[] = [];
  for (const [i, gr] of GRUPPEN.entries()) {
    const text = w(gr);
    const b = breite(text, 9.5) + 18;
    const el = (
      <g key={gr[0]}>
        <R x={gx} y={266} b={b} h={20} r={10} f={i === 0 ? FARBE : F.flaeche} deckung={i === 0 ? 0.22 : 1} rand={i === 0 ? undefined : F.linie} />
        <T x={gx + b / 2} y={279.5} g={9.5} f={i === 0 ? F.text : F.leise} anker="middle">
          {text}
        </T>
      </g>
    );
    gx += b + 6;
    chips.push(el);
  }

  return (
    <Telefon
      titel={s(en, 'Kontakte', 'Contacts')}
      farbe={FARBE}
      label={s(
        en,
        'Kontakte am Telefon mit Geburtstagen und Jahrestagen der nächsten 30 Tage und einer Liste mit Initialen, erfundene Personen',
        'Contacts on the phone with birthdays and anniversaries of the next 30 days and a list with initials, invented people',
      )}
    >
      <R x={24} y={94} b={252} h={28} r={14} f={F.flaeche2} rand={F.linie} />
      <circle cx={41} cy={107.5} r={4.5} fill="none" stroke={F.dim} strokeWidth={1.3} />
      <path d="M44.5 111 l3 3" stroke={F.dim} strokeWidth={1.3} strokeLinecap="round" />
      <T x={54} y={111.5} g={10} f={F.dim}>
        {s(en, 'Name, Nummer, Mail, Ort', 'Name, number, mail, place')}
      </T>

      {/* Die nächsten 30 Tage */}
      <R x={24} y={130} b={252} h={128} r={10} f={F.flaeche} rand={F.linie} />
      <T x={36} y={148} g={10} w={500}>
        {s(en, 'Nächste 30 Tage', 'Next 30 days')}
      </T>
      <T x={264} y={148} g={8.5} f={F.dim} anker="end">
        {s(en, 'Geburtstage und Jahrestage', 'Birthdays and anniversaries')}
      </T>
      {ANLAESSE.map((a, i) => {
        const yy = 158 + i * 33;
        return (
          <g key={a.kuerzel}>
            <Kopfbild x={48} y={yy + 14} r={12} text={a.kuerzel} farbe={a.farbe} />
            <T x={68} y={yy + 11} g={10} w={500}>
              {typeof a.name === 'string' ? a.name : w(a.name)}
            </T>
            <T x={68} y={yy + 23} g={8.5} f={F.dim}>
              {w(a.was)}
            </T>
            <T x={264} y={yy + 11} g={9} f={i === 0 ? FARBE : F.leise} anker="end" w={500}>
              {w(a.bald)}
            </T>
            <T x={264} y={yy + 23} g={8.5} f={F.dim} anker="end" art="mono">
              {w(a.datum)}
            </T>
          </g>
        );
      })}

      {chips}
      {zeilen}
      <TelefonReiter reiter={en ? ['Contacts', 'Groups', 'Bin'] : ['Kontakte', 'Gruppen', 'Papierkorb']} aktiv={0} farbe={FARBE} />
    </Telefon>
  );
}
