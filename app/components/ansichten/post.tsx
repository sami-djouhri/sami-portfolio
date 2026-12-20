import { breite, Chip, F, Fenster, R, s, T, type AnsichtProps } from './kit';

/**
 * Post: Eingang eingescannter Briefe mit Suche und Reitern, rechts Verträge
 * und Fristen mit Kündigungsfrist und Monatsbetrag, dazu „Frist in den
 * Kalender“. Erfundene Absender und Beträge.
 */
const FARBE = '#e0956b';

type Paar = [string, string];

const BRIEFE: { von: string; betreff: Paar; datum: Paar; marke?: { text: Paar; farbe: string }; neu?: boolean }[] = [
  { von: 'Stadtwerke Musterstadt', betreff: ['Neuer Abschlag ab Januar', 'New instalment from January'], datum: ['08.12.', 'Dec 8'], marke: { text: ['Vertrag', 'Contract'], farbe: FARBE }, neu: true },
  { von: 'Beispiel Versicherung AG', betreff: ['Beitragsrechnung 2027', 'Premium invoice 2027'], datum: ['05.12.', 'Dec 5'], marke: { text: ['Vertrag', 'Contract'], farbe: FARBE }, neu: true },
  { von: 'Finanzamt Musterstadt', betreff: ['Bescheid für 2025', 'Notice for 2025'], datum: ['02.12.', 'Dec 2'], marke: { text: ['in 14 Tagen', 'in 14 days'], farbe: F.blau } },
  { von: 'Zahnarztpraxis Muster', betreff: ['Erinnerung Kontrolle', 'Check-up reminder'], datum: ['28.11.', 'Nov 28'] },
  { von: 'Mobilfunk Beispiel GmbH', betreff: ['Änderung der Preise', 'Change of prices'], datum: ['21.11.', 'Nov 21'], marke: { text: ['Vertrag', 'Contract'], farbe: FARBE } },
  { von: 'Stadtbibliothek Musterstadt', betreff: ['Ausweis verlängert', 'Card renewed'], datum: ['14.11.', 'Nov 14'] },
];

const VERTRAEGE: { name: string; art: Paar; betrag: Paar; frist: Paar; bis: Paar; knapp?: boolean }[] = [
  { name: 'Stadtwerke Musterstadt', art: ['Strom', 'Electricity'], betrag: ['64,00 €', '€64.00'], frist: ['6 Wochen zum Monatsende', '6 weeks to month end'], bis: ['kündbar bis 15.01.', 'cancel by Jan 15'], knapp: true },
  { name: 'Mobilfunk Beispiel GmbH', art: ['Telefon', 'Phone'], betrag: ['19,99 €', '€19.99'], frist: ['1 Monat', '1 month'], bis: ['kündbar bis 31.03.', 'cancel by Mar 31'] },
  { name: 'Beispiel Versicherung AG', art: ['Hausrat', 'Contents'], betrag: ['8,40 €', '€8.40'], frist: ['3 Monate zum Jahresende', '3 months to year end'], bis: ['kündbar bis 30.09.', 'cancel by Sep 30'] },
];

/** Ein eingescanntes Blatt als Vorschau. */
function Blatt({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={22} height={28} rx={2} fill={F.flaeche2} stroke={F.linieStark} strokeOpacity={0.6} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + 4} y={y + 6 + i * 5} width={i === 0 ? 9 : 14} height={1.6} rx={0.8} fill={F.linieStark} />
      ))}
    </g>
  );
}

export default function Post({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  const reiter = en ? ['Inbox', 'Follow-up', 'Archive'] : ['Eingang', 'Wiedervorlage', 'Archiv'];
  let rx = 16;
  return (
    <Fenster
      titel={s(en, 'Post', 'Mail')}
      farbe={FARBE}
      label={s(
        en,
        'Post-App: Eingang eingescannter Briefe mit Suche, rechts Verträge mit Kündigungsfrist und Monatsbetrag, erfundene Daten',
        'Mail app: inbox of scanned letters with search, contracts with notice period and monthly amount on the right, invented data',
      )}
    >
      {/* Suche und Reiter */}
      <R x={16} y={68} b={360} h={24} r={12} f={F.flaeche2} rand={F.linie} />
      <circle cx={31} cy={79.5} r={4} fill="none" stroke={F.dim} strokeWidth={1.2} />
      <path d="M34 83 l3 3" stroke={F.dim} strokeWidth={1.2} strokeLinecap="round" />
      <T x={44} y={84} g={9.5} f={F.dim}>
        {s(en, 'Betreff, Absender oder Text im Brief', 'Subject, sender or text in the letter')}
      </T>
      <R x={316} y={72} b={54} h={16} r={8} f={FARBE} deckung={0.22} />
      <T x={343} y={83.5} g={8.5} anker="middle" w={500}>
        {s(en, 'Scannen', 'Scan')}
      </T>
      {reiter.map((r, i) => {
        const b = breite(r, 9.5) + 8;
        const el = (
          <g key={r}>
            <T x={rx} y={114} g={9.5} f={i === 0 ? F.text : F.dim} w={i === 0 ? 500 : 400}>
              {r}
            </T>
            {i === 0 ? <rect x={rx} y={119} width={b - 8} height={2} rx={1} fill={FARBE} /> : null}
          </g>
        );
        rx += b + 14;
        return el;
      })}
      <line x1={16} x2={376} y1={122} y2={122} stroke={F.linie} />

      {BRIEFE.map((b, i) => {
        const y = 128 + i * 44;
        return (
          <g key={b.von}>
            <R x={16} y={y} b={360} h={40} r={7} f={F.flaeche} />
            <Blatt x={26} y={y + 6} />
            {b.neu ? <circle cx={58} cy={y + 14} r={3} fill={FARBE} /> : null}
            <T x={b.neu ? 66 : 58} y={y + 17} g={10} w={b.neu ? 600 : 500}>
              {b.von}
            </T>
            <T x={58} y={y + 30} g={8.5} f={F.dim}>
              {w(b.betreff)}
            </T>
            <T x={366} y={y + 14} g={8.5} f={F.dim} anker="end" art="mono">
              {w(b.datum)}
            </T>
            {b.marke ? (
              <Chip x={366 - (breite(w(b.marke.text), 8) + 16)} y={y + 19} text={w(b.marke.text)} farbe={b.marke.farbe} g={8} />
            ) : null}
          </g>
        );
      })}

      {/* Verträge und Fristen */}
      <R x={388} y={68} b={236} h={316} r={10} f={F.flaeche} rand={F.linie} />
      <T x={400} y={88} g={11} w={500}>
        {s(en, 'Verträge und Fristen', 'Contracts and deadlines')}
      </T>
      {VERTRAEGE.map((v, i) => {
        const yy = [98, 208, 284][i] ?? 98;
        const h = v.knapp ? 102 : 68;
        return (
          <g key={v.name}>
            <R x={398} y={yy} b={216} h={h} r={8} f={F.flaeche2} rand={v.knapp ? FARBE : undefined} />
            <T x={408} y={yy + 16} g={9.5} w={500}>
              {v.name}
            </T>
            <T x={408} y={yy + 29} g={8.5} f={F.dim}>
              {w(v.art)}
            </T>
            <T x={604} y={yy + 16} g={10} f={FARBE} anker="end" art="mono" w={500}>
              {w(v.betrag)}
            </T>
            <T x={604} y={yy + 29} g={8} f={F.dim} anker="end">
              {s(en, 'je Monat', 'per month')}
            </T>
            <T x={408} y={yy + 47} g={8.5} f={F.leise}>
              {`${s(en, 'Kündigungsfrist', 'Notice')}: ${w(v.frist)}`}
            </T>
            <T x={408} y={yy + 61} g={8.5} f={v.knapp ? F.warnung : F.dim}>
              {w(v.bis)}
            </T>
            {v.knapp ? (
              <g>
                <R x={408} y={yy + 72} b={196} h={20} r={10} f={FARBE} deckung={0.22} />
                <rect x={418} y={yy + 77} width={10} height={10} rx={2} fill="none" stroke={F.text} strokeWidth={1} />
                <line x1={418} x2={428} y1={yy + 80} y2={yy + 80} stroke={F.text} strokeWidth={1} />
                <T x={436} y={yy + 85.5} g={9} w={500}>
                  {s(en, 'Frist in den Kalender', 'Deadline to calendar')}
                </T>
              </g>
            ) : null}
          </g>
        );
      })}
      <line x1={400} x2={612} y1={362} y2={362} stroke={F.linie} />
      <T x={400} y={378} g={9} f={F.leise}>
        {s(en, 'Zusammen je Monat', 'Total per month')}
      </T>
      <T x={612} y={378} g={10} f={F.text} anker="end" art="mono" w={500}>
        {s(en, '92,39 €', '€92.39')}
      </T>
    </Fenster>
  );
}
