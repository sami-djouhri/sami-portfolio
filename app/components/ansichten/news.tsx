import { Balken, breite, F, Haken, R, s, T, Telefon, TelefonReiter, type AnsichtProps } from './kit';

/**
 * News am Telefon: das Morgen-Briefing mit Wiedergabeleiste für die
 * Sprachfassung, darunter die Punkte zum Abhaken, je Punkt „mehr davon“ und
 * „weniger davon“. Erfundene Meldungen aus Musterstadt.
 */
const FARBE = '#6cc6f0';

type Paar = [string, string];

const PUNKTE: { thema: Paar; text: Paar; farbe: string; an?: boolean; wertung?: 'mehr' | 'weniger' }[] = [
  { thema: ['Wetter', 'Weather'], text: ['Trocken, bis 6 Grad, abends Nebel', 'Dry, up to 6 degrees, fog tonight'], farbe: F.himmel, an: true },
  { thema: ['Verkehr', 'Traffic'], text: ['Baustelle Hauptstraße bis Freitag', 'Main Street roadworks until Friday'], farbe: F.kupfer },
  { thema: ['Stadt', 'Town'], text: ['Bücherei öffnet samstags länger', 'Library opens longer on Saturdays'], farbe: F.salbei, wertung: 'mehr' },
  { thema: ['Technik', 'Tech'], text: ['Neue Version eines Fotoprogramms', 'New version of a photo editor'], farbe: F.violett },
  { thema: ['Sport', 'Sport'], text: ['Lauftreff startet wieder im Park', 'Running group restarts in the park'], farbe: F.erfolg, wertung: 'weniger' },
];

/** Knopf mit Daumen-Ersatz: Plus oder Minus als Strich, dazu der Text. */
function Wertung({ x, y, text, plus, aktiv }: { x: number; y: number; text: string; plus: boolean; aktiv: boolean }) {
  const b = breite(text, 8) + 26;
  const c = aktiv ? FARBE : F.dim;
  return (
    <g>
      <rect x={x} y={y} width={b} height={17} rx={8.5} fill={aktiv ? FARBE : 'none'} fillOpacity={aktiv ? 0.16 : undefined} stroke={c} strokeOpacity={0.55} />
      <path d={plus ? `M${x + 8} ${y + 8.5} h6 M${x + 11} ${y + 5.5} v6` : `M${x + 8} ${y + 8.5} h6`} stroke={c} strokeWidth={1.3} strokeLinecap="round" />
      <T x={x + 19} y={y + 11.8} g={8} f={aktiv ? F.text : F.leise}>
        {text}
      </T>
    </g>
  );
}

export default function News({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  const mehr = s(en, 'mehr davon', 'more like this');
  const weniger = s(en, 'weniger davon', 'less like this');
  return (
    <Telefon
      titel="News"
      farbe={FARBE}
      label={s(
        en,
        'News am Telefon: Morgen-Briefing mit Sprachfassung, Punkte zum Abhaken und Bewerten, erfundene Meldungen',
        'News on the phone: morning briefing with an audio version, items to tick off and rate, invented items',
      )}
    >
      <T x={24} y={108} g={12} w={500}>
        {s(en, 'Briefing, Mittwoch', 'Briefing, Wednesday')}
      </T>
      <T x={24} y={122} g={8.5} f={F.dim}>
        {s(en, 'Musterstadt · 5 Punkte · 4 Minuten', 'Musterstadt · 5 items · 4 minutes')}
      </T>

      {/* Wiedergabe */}
      <R x={24} y={130} b={252} h={54} r={10} f={F.flaeche} rand={F.linie} />
      <circle cx={48} cy={157} r={14} fill={FARBE} fillOpacity={0.9} />
      <rect x={43} y={151} width={3.2} height={12} rx={1} fill={F.grund} />
      <rect x={49.8} y={151} width={3.2} height={12} rx={1} fill={F.grund} />
      <T x={72} y={150} g={9.5} w={500}>
        {s(en, 'Sprachfassung', 'Audio version')}
      </T>
      <T x={264} y={150} g={8.5} f={F.dim} anker="end" art="mono">
        {s(en, '1,0x', '1.0x')}
      </T>
      <Balken x={72} y={158} b={192} anteil={0.3} farbe={FARBE} h={4} />
      <T x={72} y={176} g={8} f={F.dim} art="mono">
        1:12
      </T>
      <T x={264} y={176} g={8} f={F.dim} anker="end" art="mono">
        4:05
      </T>

      {PUNKTE.map((p, i) => {
        const y = 192 + i * 64;
        return (
          <g key={p.thema[0]} opacity={p.an ? 0.5 : 1}>
            <R x={24} y={y} b={252} h={58} r={9} f={F.flaeche} />
            <rect x={24} y={y + 10} width={2.5} height={38} rx={1} fill={p.farbe} />
            <Haken x={36} y={y + 10} an={p.an} farbe={FARBE} g={12} />
            <T x={56} y={y + 14} g={8} f={p.farbe} w={600}>
              {w(p.thema).toUpperCase()}
            </T>
            <T x={56} y={y + 28} g={10.5} w={500}>
              {w(p.text)}
            </T>
            <Wertung x={56} y={y + 35} text={mehr} plus aktiv={p.wertung === 'mehr'} />
            <Wertung x={56 + breite(mehr, 8) + 32} y={y + 35} text={weniger} plus={false} aktiv={p.wertung === 'weniger'} />
          </g>
        );
      })}

      <TelefonReiter reiter={en ? ['Briefing', 'Articles', 'Saved'] : ['Briefing', 'Artikel', 'Gemerkt']} aktiv={0} farbe={FARBE} />
    </Telefon>
  );
}
