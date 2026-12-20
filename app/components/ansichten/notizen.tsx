import type { ReactElement } from 'react';

import { breite, Chip, F, Fenster, Haken, R, s, Strich, T, type AnsichtProps } from './kit';

/**
 * Notizen: links Notizbücher und Tags, in der Mitte die Liste, rechts eine
 * Notiz in Markdown mit Anhang und Verknüpfungen zu Termin und Projekt.
 * Erfundene Inhalte.
 */
const FARBE = '#b5c76a';

type Paar = [string, string];

const BUECHER: { name: Paar; zahl: number }[] = [
  { name: ['Haushalt', 'Household'], zahl: 12 },
  { name: ['Garten', 'Garden'], zahl: 8 },
  { name: ['Reisen', 'Travel'], zahl: 5 },
  { name: ['Rezepte', 'Recipes'], zahl: 21 },
  { name: ['Lernen', 'Learning'], zahl: 7 },
];

const ALLE = BUECHER.reduce((a, b) => a + b.zahl, 0);

const TAGS: Paar[] = [
  ['#idee', '#idea'],
  ['#einkauf', '#shopping'],
  ['#frühjahr', '#spring'],
  ['#offen', '#open'],
];

const LISTE: { titel: Paar; zeit: Paar; tag: Paar; angeheftet?: boolean; aktiv?: boolean }[] = [
  { titel: ['Gartenplan Frühjahr', 'Garden plan for spring'], zeit: ['vor 2 Std.', '2 h ago'], tag: ['#frühjahr', '#spring'], angeheftet: true, aktiv: true },
  { titel: ['Packliste Wochenende', 'Weekend packing list'], zeit: ['gestern', 'yesterday'], tag: ['#offen', '#open'], angeheftet: true },
  { titel: ['Ideen Geburtstag Jonas', 'Ideas for Jonas\'s birthday'], zeit: ['Mo', 'Mon'], tag: ['#idee', '#idea'] },
  { titel: ['Linsensuppe mit Möhren', 'Lentil soup with carrots'], zeit: ['3. Dez.', 'Dec 3'], tag: ['#einkauf', '#shopping'] },
  { titel: ['Fragen an die Werkstatt', 'Questions for the garage'], zeit: ['28. Nov.', 'Nov 28'], tag: ['#offen', '#open'] },
];

/** Kleine Stecknadel für angeheftete Notizen. */
function Nadel({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={2.6} fill={FARBE} />
      <path d={`M${x} ${y + 2.6} v5`} stroke={FARBE} strokeWidth={1.2} strokeLinecap="round" />
    </g>
  );
}

export default function Notizen({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);

  let tx = 16;
  let ty = 266;
  const tags: ReactElement[] = [];
  for (const t of TAGS) {
    const text = w(t);
    const b = breite(text, 8.5) + 16;
    if (tx + b > 136) {
      tx = 16;
      ty += 22;
    }
    const el = <Chip key={t[0]} x={tx} y={ty} text={text} farbe={F.leise} g={8.5} />;
    tx += b + 5;
    tags.push(el);
  }

  const md = 352;
  return (
    <Fenster
      titel={s(en, 'Notizen', 'Notes')}
      farbe={FARBE}
      label={s(
        en,
        'Notizen-App mit Notizbüchern, Tags, Liste und einer Markdown-Notiz mit Anhang und Verknüpfungen, erfundene Inhalte',
        'Notes app with notebooks, tags, a list and a Markdown note with an attachment and links, invented content',
      )}
    >
      {/* Seitenleiste */}
      <R x={16} y={68} b={120} h={24} r={12} f={F.flaeche2} rand={F.linie} />
      <T x={30} y={84} g={9} f={F.dim}>
        {s(en, 'Suchen', 'Search')}
      </T>
      <T x={18} y={112} g={8.5} f={F.dim} w={600}>
        {s(en, 'NOTIZBÜCHER', 'NOTEBOOKS')}
      </T>
      {BUECHER.map((b, i) => {
        const y = 120 + i * 22;
        const an = false;
        return (
          <g key={b.name[0]}>
            {an ? <R x={16} y={y} b={120} h={20} r={5} f={FARBE} deckung={0.16} /> : null}
            <rect x={24} y={y + 6} width={8} height={9} rx={1.5} fill="none" stroke={an ? FARBE : F.dim} />
            <T x={38} y={y + 14} g={9.5} f={an ? F.text : F.leise}>
              {w(b.name)}
            </T>
            <T x={130} y={y + 14} g={8.5} f={F.dim} anker="end" art="mono">
              {String(b.zahl)}
            </T>
          </g>
        );
      })}
      <T x={18} y={256} g={8.5} f={F.dim} w={600}>
        TAGS
      </T>
      {tags}
      <line x1={16} x2={136} y1={322} y2={322} stroke={F.linie} />
      <T x={18} y={340} g={9} f={F.leise}>
        {s(en, 'Geteilte Links', 'Shared links')}
      </T>
      <T x={130} y={340} g={8.5} f={F.dim} anker="end" art="mono">
        2
      </T>
      <T x={18} y={360} g={9} f={F.leise}>
        {s(en, 'Archiv', 'Archive')}
      </T>

      {/* Liste */}
      <line x1={146} x2={146} y1={64} y2={400} stroke={F.linie} />
      <T x={156} y={84} g={11} w={500}>
        {s(en, 'Alle Notizen', 'All notes')}
      </T>
      <T x={330} y={84} g={8.5} f={F.dim} anker="end">
        {s(en, `${ALLE} Notizen`, `${ALLE} notes`)}
      </T>
      {LISTE.map((n, i) => {
        const y = 94 + i * 58;
        return (
          <g key={n.titel[0]}>
            <R x={154} y={y} b={178} h={52} r={7} f={n.aktiv ? F.flaeche2 : F.flaeche} rand={n.aktiv ? FARBE : undefined} />
            <T x={164} y={y + 16} g={9.5} w={500}>
              {w(n.titel)}
            </T>
            {n.angeheftet ? <Nadel x={322} y={y + 10} /> : null}
            <Strich x={164} y={y + 28} b={140} h={4} />
            <T x={164} y={y + 44} g={8} f={F.dim}>
              {w(n.zeit)}
            </T>
            <T x={322} y={y + 44} g={8} f={FARBE} anker="end">
              {w(n.tag)}
            </T>
          </g>
        );
      })}

      {/* Notiz */}
      <line x1={340} x2={340} y1={64} y2={400} stroke={F.linie} />
      <T x={md} y={88} g={14} w={500}>
        {s(en, 'Gartenplan Frühjahr', 'Garden plan for spring')}
      </T>
      <R x={570} y={74} b={54} h={20} r={10} f={FARBE} deckung={0.2} />
      <T x={597} y={87.5} g={8.5} anker="middle" w={500}>
        {s(en, 'Teilen', 'Share')}
      </T>
      <T x={md} y={104} g={8.5} f={F.dim}>
        {s(en, 'Garten · geändert vor 2 Std. · Markdown', 'Garden · edited 2 h ago · Markdown')}
      </T>
      <line x1={md} x2={624} y1={114} y2={114} stroke={F.linie} />
      <T x={md} y={134} g={10.5} w={600} art="mono">
        <tspan fill={F.dim}>## </tspan>
        {s(en, 'Beete', 'Beds')}
      </T>
      {[
        s(en, 'Tomaten an die Südseite', 'Tomatoes on the south side'),
        s(en, 'Kräuter in den Hochkasten', 'Herbs in the raised box'),
        s(en, 'Bohnen nach den Erbsen', 'Beans after the peas'),
      ].map((z, i) => (
        <g key={z}>
          <circle cx={md + 4} cy={150 + i * 16} r={1.8} fill={FARBE} />
          <T x={md + 12} y={153.5 + i * 16} g={10} f={F.leise}>
            {z}
          </T>
        </g>
      ))}
      <T x={md} y={214} g={10.5} w={600} art="mono">
        <tspan fill={F.dim}>## </tspan>
        {s(en, 'Zu erledigen', 'To do')}
      </T>
      {[
        { t: s(en, 'Erde bestellen', 'Order soil'), an: true },
        { t: s(en, 'Saatgut sortieren', 'Sort the seeds'), an: false },
      ].map((z, i) => (
        <g key={z.t}>
          <Haken x={md} y={223 + i * 18} an={z.an} farbe={FARBE} g={10} />
          <T x={md + 16} y={232 + i * 18} g={10} f={z.an ? F.dim : F.leise}>
            {z.t}
          </T>
        </g>
      ))}

      {/* Anhang */}
      <T x={md} y={278} g={8.5} f={F.dim} w={600}>
        {s(en, 'ANHANG', 'ATTACHMENT')}
      </T>
      <R x={md} y={286} b={272} h={30} r={7} f={F.flaeche} rand={F.linie} />
      <path d={`M${md + 12} ${294} h9 l4 4 v11 h-13 z`} fill="none" stroke={FARBE} strokeWidth={1.1} strokeLinejoin="round" />
      <T x={md + 34} y={305} g={9.5}>
        beetplan.pdf
      </T>
      <T x={612} y={305} g={8.5} f={F.dim} anker="end" art="mono">
        240 KB
      </T>

      {/* Verknüpfungen */}
      <T x={md} y={336} g={8.5} f={F.dim} w={600}>
        {s(en, 'VERKNÜPFT MIT', 'LINKED TO')}
      </T>
      <Chip x={md} y={344} text={s(en, 'Termin: Gartenmarkt, Sa 10:00', 'Appointment: garden market, Sat 10 am')} farbe={F.blau} g={8.5} />
      <Chip x={md} y={366} text={s(en, 'Projekt: Gartenhaus', 'Project: garden shed')} farbe={F.violett} g={8.5} />
    </Fenster>
  );
}
