import { F, Haken, Punkt, R, s, Strich, T, Telefon, TelefonReiter, type AnsichtProps } from './kit';

/**
 * Betriebs-App am Telefon: Dienste je Rechner steuern ohne Shell (Zustand
 * gegen die Dienst-Liste, Neustart, Stopp), darunter ein festes Skript mit
 * root-Rechten, das auf die Unterschrift wartet. Erfundene Rechner, Dienste
 * und Skripte.
 */
type Paar = [string, string];
const FARBE = F.tuerkis;

const DIENSTE: { name: Paar; zustand: Paar; farbe: string; knopf: Paar }[] = [
  { name: ['Kalender', 'Calendar'], zustand: ['läuft', 'running'], farbe: F.erfolg, knopf: ['Neustart', 'Restart'] },
  { name: ['Notizen', 'Notes'], zustand: ['läuft', 'running'], farbe: F.erfolg, knopf: ['Neustart', 'Restart'] },
  { name: ['Suche', 'Search'], zustand: ['weicht ab', 'differs'], farbe: F.warnung, knopf: ['Starten', 'Start'] },
  { name: ['Wiki', 'Wiki'], zustand: ['bewusst aus', 'off on purpose'], farbe: F.dim, knopf: ['Starten', 'Start'] },
];

export default function HomelabApp({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  const rechner = en ? ['Node 1', 'Node 2', 'Cluster A'] : ['Knoten 1', 'Knoten 2', 'Cluster A'];
  return (
    <Telefon
      titel="Tardis"
      farbe={FARBE}
      label={s(
        en,
        'Betriebs-App am Telefon: Dienste starten und neu starten ohne Shell, ein root-Skript wartet auf die Unterschrift per Fingerabdruck, erfundene Daten',
        'Operations app on the phone: start and restart services without a shell, a root script waits for a fingerprint signature, invented data',
      )}
    >
      {/* Rechner-Wahl */}
      {rechner.map((r, i) => (
        <g key={r}>
          <R x={24 + i * 84} y={94} b={78} h={22} r={11} f={i === 1 ? FARBE : F.flaeche} deckung={i === 1 ? 0.22 : 1} />
          <T x={63 + i * 84} y={109} g={9.5} f={i === 1 ? F.text : F.dim} anker="middle">
            {r}
          </T>
        </g>
      ))}

      {/* Dienste */}
      {DIENSTE.map((d, i) => {
        const y = 126 + i * 38;
        return (
          <g key={d.name[0]}>
            <R x={24} y={y} b={252} h={34} r={8} f={F.flaeche} />
            <Punkt x={36} y={y + 17} f={d.farbe} r={3.5} />
            <T x={48} y={y + 15} g={10.5} w={500}>
              {w(d.name)}
            </T>
            <T x={48} y={y + 27} g={8} f={d.farbe} art="mono">
              {w(d.zustand)}
            </T>
            <R x={196} y={y + 7} b={72} h={20} r={6} f={F.flaeche2} rand={F.linie} />
            <T x={232} y={y + 20.5} g={8.5} f={F.leise} anker="middle">
              {w(d.knopf)}
            </T>
          </g>
        );
      })}

      {/* Freigabe */}
      <T x={30} y={294} g={9} f={F.dim} w={500}>
        {s(en, 'FREIGABEN', 'APPROVALS')}
      </T>
      <R x={24} y={302} b={252} h={210} r={10} f={F.flaeche} rand={FARBE} />
      <R x={36} y={314} b={150} h={18} r={9} f={F.warnung} deckung={0.14} />
      <T x={111} y={326.5} g={8.5} f={F.warnung} anker="middle" w={500}>
        {s(en, 'wartet auf Unterschrift', 'awaiting signature')}
      </T>
      <T x={264} y={326.5} g={8} f={F.dim} art="mono" anker="end">
        root
      </T>
      <T x={36} y={352} g={11.5} w={500}>
        {s(en, 'Platte prüfen und aufräumen', 'Check and tidy the disk')}
      </T>
      <T x={36} y={366} g={8.5} f={F.dim} art="mono">
        {s(en, 'platte-pruefen.sh · Ziel Knoten 2', 'check-disk.sh · target node 2')}
      </T>
      {/* Skripttext, aufgeklappt */}
      <R x={36} y={374} b={228} h={62} r={6} f={F.tief} />
      <T x={44} y={387} g={8} f={F.leise} art="mono">
        {s(en, '# Zweck: Platte prüfen', '# purpose: check the disk')}
      </T>
      <T x={44} y={398} g={8} f={F.leise} art="mono">
        {s(en, '# Rückweg: nichts zu tun', '# rollback: nothing to undo')}
      </T>
      <Strich x={44} y={410} b={150} f={F.dim} h={4} />
      <Strich x={44} y={420} b={110} f={F.dim} h={4} />
      <Strich x={44} y={430} b={170} f={F.dim} h={4} />
      <Haken x={36} y={444} an farbe={FARBE} g={11} />
      <T x={53} y={453} g={8.5} f={F.leise}>
        {s(en, 'ganzen Text gelesen', 'read the full text')}
      </T>
      <T x={264} y={453} g={8} f={F.dim} art="mono" anker="end">
        {s(en, 'gilt 1 Tag', 'valid 1 day')}
      </T>
      {/* Knoepfe */}
      <R x={36} y={466} b={150} h={34} r={8} f={FARBE} deckung={0.9} />
      <g fill="none" stroke={F.grund} strokeWidth={1.3} strokeLinecap="round">
        <path d="M54 489 a6 6 0 0 1 12 0" />
        <path d="M51 489 a9 9 0 0 1 18 0" />
        <path d="M60 489 v4" />
      </g>
      <T x={120} y={487} g={11} f={F.grund} w={500} anker="middle">
        {s(en, 'Freigeben', 'Approve')}
      </T>
      <R x={194} y={466} b={70} h={34} r={8} f={F.flaeche2} rand={F.linie} />
      <T x={229} y={487} g={9.5} f={F.leise} anker="middle">
        {s(en, 'Ablehnen', 'Reject')}
      </T>

      <TelefonReiter reiter={en ? ['Services', 'Approvals', 'Map', 'Devices'] : ['Dienste', 'Freigaben', 'Karte', 'Geräte']} aktiv={0} farbe={FARBE} />
    </Telefon>
  );
}
