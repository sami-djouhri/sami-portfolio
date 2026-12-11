import { Balken, F, Fenster, Punkt, R, s, T, type AnsichtProps } from './kit';

/**
 * Homelab: Betriebsuebersicht. Oben die Zaehler des Abgleichs (Soll gegen
 * Ist), links die Rechner als Gruppen mit ihren Diensten, rechts die
 * Sicherung je Rechner und die letzte Rueckspielprobe. Rechner und Dienste
 * tragen erfundene, allgemeine Namen; die Zahlen sind Zeichnung, kein Stand.
 */
type Paar = [string, string];
type Zustand = 'ok' | 'ab' | 'aus';

const AKZENT = F.tuerkis;

const ZUSTAND: Record<Zustand, { farbe: string; text: Paar }> = {
  ok: { farbe: F.erfolg, text: ['läuft', 'running'] },
  ab: { farbe: F.warnung, text: ['weicht ab', 'differs'] },
  aus: { farbe: F.dim, text: ['bewusst aus', 'off on purpose'] },
};

const GRUPPEN: { name: Paar; art: Paar; dienste: { name: Paar; z: Zustand }[] }[] = [
  {
    name: ['Knoten 1', 'Node 1'],
    art: ['Einplatinenrechner', 'single-board'],
    dienste: [
      { name: ['Hausautomation', 'Home automation'], z: 'ok' },
      { name: ['Nachrichtenbus', 'Message bus'], z: 'ok' },
      { name: ['Kalender', 'Calendar'], z: 'ok' },
      { name: ['Git-Server', 'Git server'], z: 'ok' },
      { name: ['Reverse-Proxy', 'Reverse proxy'], z: 'ok' },
    ],
  },
  {
    name: ['Knoten 2', 'Node 2'],
    art: ['Einplatinenrechner', 'single-board'],
    dienste: [
      { name: ['Notizen', 'Notes'], z: 'ok' },
      { name: ['Fotos', 'Photos'], z: 'ok' },
      { name: ['Suche', 'Search'], z: 'ab' },
      { name: ['Wiki', 'Wiki'], z: 'aus' },
      { name: ['Dokumente', 'Documents'], z: 'ok' },
    ],
  },
  {
    name: ['Cluster A', 'Cluster A'],
    art: ['x86, drei Knoten', 'x86, three nodes'],
    dienste: [
      { name: ['Sprachmodell', 'Language model'], z: 'ok' },
      { name: ['Spracherkennung', 'Speech to text'], z: 'ok' },
      { name: ['Stimme', 'Voice'], z: 'ok' },
      { name: ['Sicherungsserver', 'Backup server'], z: 'ok' },
      { name: ['Bau-Rechner', 'Build machine'], z: 'ok' },
    ],
  },
  {
    name: ['Server extern', 'External server'],
    art: ['gemietet', 'rented'],
    dienste: [
      { name: ['Webseite', 'Website'], z: 'ok' },
      { name: ['Mailserver', 'Mail server'], z: 'ok' },
      { name: ['Statusseite', 'Status page'], z: 'ok' },
      { name: ['Spielserver', 'Game server'], z: 'ok' },
    ],
  },
];

const SICHERUNG: { name: Paar; zeit: string; anteil: number }[] = [
  { name: ['Knoten 1', 'Node 1'], zeit: '03:10', anteil: 1 },
  { name: ['Knoten 2', 'Node 2'], zeit: '03:25', anteil: 1 },
  { name: ['Cluster A', 'Cluster A'], zeit: '02:40', anteil: 1 },
  { name: ['Server extern', 'External server'], zeit: '04:05', anteil: 1 },
];

export default function Homelab({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  const alle = GRUPPEN.flatMap((g) => g.dienste);
  const zahl = (z: Zustand) => alle.filter((d) => d.z === z).length;
  const kacheln: { label: string; wert: number; farbe: string }[] = [
    { label: s(en, 'Soll', 'Target'), wert: alle.length, farbe: F.text },
    { label: s(en, 'laufend', 'running'), wert: zahl('ok'), farbe: F.erfolg },
    { label: s(en, 'abweichend', 'differing'), wert: zahl('ab'), farbe: F.warnung },
    { label: s(en, 'bewusst aus', 'off on purpose'), wert: zahl('aus'), farbe: F.dim },
  ];
  const kopfText = s(en, 'Abgleich vor 4 min · alle 15 min', 'checked 4 min ago · every 15 min');
  return (
    <Fenster
      titel={s(en, 'Betrieb', 'Operations')}
      kopf={false}
      label={s(
        en,
        'Betriebsübersicht: Soll-Liste der Dienste gegen den gemessenen Ist-Zustand je Rechner, dazu Sicherung und Rückspielprobe, erfundene Daten',
        'Operations overview: the target list of services against the measured state per machine, plus backup and restore drill, invented data',
      )}
    >
      {/* eigene Kopfzeile */}
      <rect x="0" y="28" width="640" height="30" fill={F.grund} />
      <line x1="0" y1="58" x2="640" y2="58" stroke={F.linie} />
      <rect x="16" y="37" width="12" height="12" rx="3" fill={AKZENT} fillOpacity={0.9} />
      <T x={36} y={47} g={11.5} w={500}>
        {s(en, 'Soll gegen Ist', 'Target against actual')}
      </T>
      <Punkt x={624 - kopfText.length * 9 * 0.62 - 8} y={43} f={F.erfolg} r={3} />
      <T x={624} y={46.5} g={9} f={F.dim} art="mono" anker="end">
        {kopfText}
      </T>

      {/* Zaehler */}
      {kacheln.map((k, i) => (
        <g key={k.label}>
          <R x={16 + i * 102} y={68} b={96} h={44} r={8} f={F.flaeche} rand={F.linie} />
          <T x={28 + i * 102} y={86} g={8.5} f={F.dim}>
            {k.label}
          </T>
          <T x={28 + i * 102} y={104} g={14} f={k.farbe} w={500} art="mono">
            {String(k.wert)}
          </T>
        </g>
      ))}

      {/* Gruppen je Rechner */}
      {GRUPPEN.map((g, i) => {
        const x = 16 + (i % 2) * 204;
        const y = 122 + Math.floor(i / 2) * 134;
        const ok = g.dienste.filter((d) => d.z !== 'ab').length;
        return (
          <g key={g.name[0]}>
            <R x={x} y={y} b={196} h={126} r={8} f={F.flaeche} rand={F.linie} />
            <T x={x + 12} y={y + 17} g={10.5} w={500}>
              {w(g.name)}
            </T>
            <T x={x + 12} y={y + 29} g={8} f={F.dim}>
              {w(g.art)}
            </T>
            <T x={x + 184} y={y + 17} g={9} f={ok === g.dienste.length ? F.erfolg : F.warnung} art="mono" anker="end">
              {`${ok}/${g.dienste.length}`}
            </T>
            <line x1={x + 12} x2={x + 184} y1={y + 36} y2={y + 36} stroke={F.linie} />
            {g.dienste.map((d, j) => (
              <g key={d.name[0]}>
                <Punkt x={x + 16} y={y + 47 + j * 17} f={ZUSTAND[d.z].farbe} r={3} />
                <T x={x + 26} y={y + 50 + j * 17} g={9} f={d.z === 'aus' ? F.dim : F.leise}>
                  {w(d.name)}
                </T>
                <T x={x + 184} y={y + 50 + j * 17} g={8} f={ZUSTAND[d.z].farbe} art="mono" anker="end">
                  {w(ZUSTAND[d.z].text)}
                </T>
              </g>
            ))}
          </g>
        );
      })}

      {/* Abweichung im Klartext */}
      <R x={424} y={68} b={200} h={44} r={8} f={F.warnung} deckung={0.1} />
      <rect x={424} y={68} width={2.5} height={44} rx={1} fill={F.warnung} />
      <T x={434} y={85} g={9} f={F.warnung} w={500}>
        {s(en, 'Suche, Knoten 2', 'Search, node 2')}
      </T>
      <T x={434} y={100} g={8.5} f={F.leise}>
        {s(en, 'soll laufen, steht seit 12 min', 'should run, down for 12 min')}
      </T>

      {/* Sicherung */}
      <R x={424} y={122} b={200} h={262} r={8} f={F.flaeche} rand={F.linie} />
      <T x={436} y={140} g={10.5} w={500}>
        {s(en, 'Sicherung', 'Backup')}
      </T>
      <T x={436} y={152} g={8} f={F.dim}>
        {s(en, 'verschlüsselt außer Haus', 'encrypted off-site')}
      </T>
      {SICHERUNG.map((b, i) => (
        <g key={b.name[0]}>
          <T x={436} y={174 + i * 26} g={9} f={F.leise}>
            {w(b.name)}
          </T>
          <T x={612} y={174 + i * 26} g={8} f={F.dim} art="mono" anker="end">
            {s(en, `heute ${b.zeit}`, `today ${b.zeit}`)}
          </T>
          <Balken x={436} y={179 + i * 26} b={176} anteil={b.anteil} farbe={F.erfolg} h={4} />
        </g>
      ))}
      <line x1={436} x2={612} y1={278} y2={278} stroke={F.linie} />
      <T x={436} y={296} g={9.5} w={500}>
        {s(en, 'Letzte Rückspielprobe', 'Last restore drill')}
      </T>
      <R x={436} y={304} b={176} h={72} r={6} f={F.erfolg} deckung={0.08} />
      <path d="M446 322 l4 4 l8 -9" fill="none" stroke={F.erfolg} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <T x={466} y={325} g={9} f={F.erfolg} w={500}>
        {s(en, 'bestanden', 'passed')}
      </T>
      <T x={446} y={342} g={8} f={F.leise} art="mono">
        {s(en, 'Mo 05:30 · Cluster A', 'Mon 05:30 · Cluster A')}
      </T>
      <T x={446} y={357} g={8} f={F.dim} art="mono">
        {s(en, '40 Dateien, Prüfsummen gleich', '40 files, checksums match')}
      </T>
      <T x={446} y={369} g={8} f={F.dim} art="mono">
        {s(en, 'Datenbankkopie lesbar', 'database copy readable')}
      </T>
    </Fenster>
  );
}
