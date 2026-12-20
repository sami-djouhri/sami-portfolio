import { Balken, F, Fenster, Punkt, R, s, T, type AnsichtProps } from './kit';

/**
 * Lokale KI: Gateway-Ansicht. Links je Dienst ein Schluessel mit seinen
 * erlaubten Modellen, in der Mitte das Gateway, rechts die eigenen Rechner
 * mit ihrer Modellrolle und die Ersatzkette als Pfeile. Stimme und
 * Spracherkennung werden direkt angesprochen, nicht ueber das Gateway.
 * Unten die letzten Anfragen. Alle Namen und Zahlen erfunden.
 */
type Paar = [string, string];
const AKZENT = F.violett;

const SCHLUESSEL: { name: Paar; ende: string; erlaubt: Paar[] }[] = [
  { name: ['Briefing', 'Briefing'], ende: '7c1e', erlaubt: [['Schnell', 'Fast'], ['Groß', 'Large']] },
  { name: ['Bots', 'Bots'], ende: 'a41f', erlaubt: [['Schnell', 'Fast']] },
  { name: ['Nachrichten', 'News'], ende: '09bd', erlaubt: [['Schnell', 'Fast'], ['Groß', 'Large']] },
  { name: ['Wochenbericht', 'Weekly report'], ende: 'e3a2', erlaubt: [['Groß', 'Large']] },
];

const RECHNER: { name: Paar; rolle: Paar; last: number; farbe: string; aus?: boolean }[] = [
  { name: ['Rechner A', 'Machine A'], rolle: ['Schnell', 'Fast'], last: 0.62, farbe: F.erfolg, aus: true },
  { name: ['Rechner B', 'Machine B'], rolle: ['Schnell, Ersatz', 'Fast, fallback'], last: 0.41, farbe: F.erfolg },
  { name: ['Rechner C', 'Machine C'], rolle: ['Groß', 'Large'], last: 0.28, farbe: F.erfolg },
];
const DIREKT: { name: Paar; rolle: Paar }[] = [
  { name: ['Rechner D', 'Machine D'], rolle: ['Stimme', 'Voice'] },
  { name: ['Rechner B', 'Machine B'], rolle: ['Spracherkennung', 'Speech to text'] },
];

const LOG: { zeit: string; dienst: Paar; absicht: Paar; weg: Paar; dauer: string; farbe: string }[] = [
  { zeit: '10:42:11', dienst: ['Bots', 'Bots'], absicht: ['schnell', 'fast'], weg: ['A Zeitgrenze, weiter an B', 'A timed out, on to B'], dauer: '0,8 s', farbe: F.warnung },
  { zeit: '10:42:07', dienst: ['Briefing', 'Briefing'], absicht: ['gründlich', 'thorough'], weg: ['C', 'C'], dauer: '2,1 s', farbe: F.erfolg },
  { zeit: '10:41:58', dienst: ['Nachrichten', 'News'], absicht: ['schnell', 'fast'], weg: ['B', 'B'], dauer: '0,6 s', farbe: F.erfolg },
  { zeit: '10:41:40', dienst: ['Wochenbericht', 'Weekly report'], absicht: ['schnell', 'fast'], weg: ['abgewiesen, Modell nicht erlaubt', 'refused, model not allowed'], dauer: '', farbe: F.fehler },
];

export default function LokaleKi({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  const gx = 252;
  const gy = 112;
  return (
    <Fenster
      titel="Gateway"
      kopf={false}
      label={s(
        en,
        'Gateway für lokale Sprachmodelle: Schlüssel je Dienst mit erlaubten Modellen, eigene Rechner mit Modellrollen und Ersatzkette, letzte Anfragen, erfundene Daten',
        'Gateway for local language models: one key per service with allowed models, own machines with model roles and a fallback chain, recent requests, invented data',
      )}
    >
      <rect x="0" y="28" width="640" height="30" fill={F.grund} />
      <line x1="0" y1="58" x2="640" y2="58" stroke={F.linie} />
      <rect x="16" y="37" width="12" height="12" rx="3" fill={AKZENT} fillOpacity={0.9} />
      <T x={36} y={47} g={11.5} w={500}>
        Gateway
      </T>
      <T x={624} y={46.5} g={9} f={F.dim} art="mono" anker="end">
        {s(en, 'alle Modelle im Haus · kein Anbieter', 'all models at home · no provider')}
      </T>

      {/* Schluessel je Dienst */}
      <T x={16} y={78} g={9} f={F.dim} w={500}>
        {s(en, 'SCHLÜSSEL JE DIENST', 'KEY PER SERVICE')}
      </T>
      {SCHLUESSEL.map((k, i) => {
        const y = 86 + i * 46;
        let cx = 28;
        return (
          <g key={k.name[0]}>
            <R x={16} y={y} b={196} h={40} r={7} f={F.flaeche} rand={F.linie} />
            <T x={28} y={y + 15} g={10} w={500}>
              {w(k.name)}
            </T>
            <T x={200} y={y + 15} g={8} f={F.dim} art="mono" anker="end">
              {`••••${k.ende}`}
            </T>
            {k.erlaubt.map((e) => {
              const b = w(e).length * 8 * 0.58 + 12;
              const el = (
                <g key={e[0]}>
                  <rect x={cx} y={y + 21} width={b} height={13} rx={6.5} fill={AKZENT} fillOpacity={0.14} stroke={AKZENT} strokeOpacity={0.45} />
                  <T x={cx + b / 2} y={y + 30.5} g={8} f={AKZENT} anker="middle">
                    {w(e)}
                  </T>
                </g>
              );
              cx += b + 5;
              return el;
            })}
            <line x1={212} y1={y + 20} x2={gx} y2={gy + 50} stroke={F.linieStark} strokeOpacity={0.6} />
          </g>
        );
      })}

      {/* Gateway */}
      <R x={gx} y={gy} b={118} h={100} r={10} f={F.flaeche2} rand={AKZENT} />
      <T x={gx + 59} y={gy + 22} g={11.5} w={500} anker="middle">
        Gateway
      </T>
      <T x={gx + 59} y={gy + 36} g={8} f={F.dim} anker="middle">
        {s(en, 'wählt nach Schlüssel', 'picks by key')}
      </T>
      <T x={gx + 59} y={gy + 47} g={8} f={F.dim} anker="middle">
        {s(en, 'und Absicht', 'and intent')}
      </T>
      <line x1={gx + 12} x2={gx + 106} y1={gy + 56} y2={gy + 56} stroke={F.linie} />
      <T x={gx + 12} y={gy + 70} g={8} f={F.leise} art="mono">
        {s(en, 'schnell: A, B, C', 'fast: A, B, C')}
      </T>
      <T x={gx + 12} y={gy + 82} g={8} f={F.leise} art="mono">
        {s(en, 'gründlich: C, B', 'thorough: C, B')}
      </T>

      {/* Rechner ueber das Gateway */}
      <T x={404} y={78} g={9} f={F.dim} w={500}>
        {s(en, 'EIGENE RECHNER', 'OWN MACHINES')}
      </T>
      {RECHNER.map((r, i) => {
        const y = 86 + i * 44;
        return (
          <g key={r.rolle[0]}>
            <line x1={gx + 118} y1={gy + 50} x2={404} y2={y + 19} stroke={AKZENT} strokeOpacity={0.45} />
            <R x={404} y={y} b={192} h={38} r={7} f={F.flaeche} rand={r.aus ? F.warnung : F.linie} />
            <Punkt x={416} y={y + 13} f={r.aus ? F.warnung : r.farbe} r={3} />
            <T x={425} y={y + 16} g={9.5} w={500}>
              {w(r.name)}
            </T>
            <T x={586} y={y + 16} g={8.5} f={AKZENT} anker="end">
              {w(r.rolle)}
            </T>
            {r.aus ? (
              <T x={416} y={y + 30} g={8} f={F.warnung} art="mono">
                {s(en, 'Zeitgrenze erreicht', 'timeout reached')}
              </T>
            ) : (
              <Balken x={416} y={y + 25} b={170} anteil={r.last} farbe={F.linieStark} h={4} />
            )}
          </g>
        );
      })}
      {/* Ersatzkette */}
      <g fill="none" stroke={F.leise} strokeWidth={1.1}>
        <path d="M596 105 C 612 110, 612 145, 600 149" />
        <path d="M596 149 C 612 154, 612 189, 600 193" />
      </g>
      <path d="M600 149 l5 -3.5 v7 z" fill={F.leise} transform="rotate(180 600 149)" />
      <path d="M600 193 l5 -3.5 v7 z" fill={F.leise} transform="rotate(180 600 193)" />
      <T x={622} y={130} g={7.5} f={F.dim} anker="middle" art="mono">
        1
      </T>
      <T x={622} y={174} g={7.5} f={F.dim} anker="middle" art="mono">
        2
      </T>

      {/* direkt angesprochen */}
      <T x={404} y={228} g={8} f={F.dim}>
        {s(en, 'direkt angesprochen', 'called directly')}
      </T>
      {DIREKT.map((d, i) => (
        <g key={d.rolle[0]}>
          <R x={404 + i * 98} y={234} b={92} h={36} r={7} f={F.flaeche} rand={F.linie} />
          <T x={412 + i * 98} y={248} g={8.5} f={F.leise}>
            {w(d.name)}
          </T>
          <T x={412 + i * 98} y={261} g={8.5} f={AKZENT}>
            {w(d.rolle)}
          </T>
        </g>
      ))}

      {/* letzte Anfragen */}
      <R x={16} y={284} b={608} h={100} r={8} f={F.flaeche} rand={F.linie} />
      <T x={28} y={301} g={9} f={F.dim} w={500}>
        {s(en, 'LETZTE ANFRAGEN', 'RECENT REQUESTS')}
      </T>
      {LOG.map((l, i) => {
        const y = 320 + i * 17;
        return (
          <g key={l.zeit}>
            <Punkt x={32} y={y - 3} f={l.farbe} r={2.5} />
            <T x={42} y={y} g={8.5} f={F.dim} art="mono">
              {l.zeit}
            </T>
            <T x={104} y={y} g={8.5} f={F.leise}>
              {w(l.dienst)}
            </T>
            <T x={200} y={y} g={8.5} f={F.dim} art="mono">
              {w(l.absicht)}
            </T>
            <T x={276} y={y} g={8.5} f={l.farbe === F.fehler ? F.fehler : F.leise}>
              {w(l.weg)}
            </T>
            <T x={612} y={y} g={8.5} f={F.dim} art="mono" anker="end">
              {en ? l.dauer.replace(',', '.') : l.dauer}
            </T>
          </g>
        );
      })}
    </Fenster>
  );
}
