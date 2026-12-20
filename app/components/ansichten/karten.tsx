import { F, R, s, T, Telefon, TelefonReiter, type AnsichtProps } from './kit';

/**
 * Karten am Telefon: eine erfundene Gegend (Strassen, Fluss, Gruenflaechen
 * als Formen, keine echte Stadt), eine Route mit Start und Ziel, die Wahl
 * des Verkehrsmittels und das Hoehenprofil mit Farbe nach Steigung.
 */
const FARBE = '#59d3a8';
const STRASSE = '#3a342a';

/** Hoehe in Metern ueber Start, je Abschnitt der Route. */
const PROFIL = [0, 2, 3, 3, 6, 12, 19, 24, 26, 27, 31, 38, 42, 41, 40];

export default function Karten({ en }: AnsichtProps) {
  const route = 'M62 302 L62 262 L112 240 L150 236 L166 196 L214 172 L232 158';
  const px0 = 34;
  const px1 = 266;
  const py0 = 494;
  const hoch = 44;
  const pts = PROFIL.map((h, i) => [px0 + ((px1 - px0) * i) / (PROFIL.length - 1), py0 - (h / 42) * hoch] as const);
  const steigung = (i: number) => {
    const d = (PROFIL[i + 1] ?? 0) - (PROFIL[i] ?? 0);
    return d >= 6 ? F.fehler : d >= 3 ? F.warnung : FARBE;
  };
  const modi = en ? ['Car', 'Bike', 'Walk', 'Transit'] : ['Auto', 'Rad', 'Fuß', 'Bus und Bahn'];
  const breiten = [48, 48, 48, 88];
  return (
    <Telefon
      titel={s(en, 'Karten', 'Maps')}
      farbe={FARBE}
      label={s(
        en,
        'Karten am Telefon: eine erfundene Gegend mit Route, Wahl des Verkehrsmittels und Höhenprofil',
        'Maps on the phone: an invented area with a route, choice of transport and elevation profile',
      )}
    >
      <defs>
        <clipPath id="karten-flaeche">
          <rect x={16} y={85} width={268} height={243} />
        </clipPath>
      </defs>
      <g clipPath="url(#karten-flaeche)">
        <rect x={16} y={85} width={268} height={243} fill="#12100c" />
        {/* Gruen */}
        <polygon points="34,150 104,138 118,196 48,206" fill={F.salbei} fillOpacity={0.2} />
        <polygon points="196,282 270,270 290,330 204,334" fill={F.salbei} fillOpacity={0.2} />
        <circle cx={250} cy={208} r={18} fill={F.salbei} fillOpacity={0.14} />
        {/* Fluss */}
        <path d="M10 262 Q90 196 160 222 T300 206" fill="none" stroke={F.himmel} strokeOpacity={0.3} strokeWidth={15} />
        {/* Strassen */}
        <path d="M10 236 L300 236" fill="none" stroke={STRASSE} strokeWidth={2} />
        <path d="M62 85 L62 340" fill="none" stroke={STRASSE} strokeWidth={4} />
        <path d="M10 300 L120 280 L300 296" fill="none" stroke={STRASSE} strokeWidth={3} />
        <path d="M150 85 L150 236 L130 340" fill="none" stroke={STRASSE} strokeWidth={2} />
        <path d="M112 240 L150 236 L166 196 L214 172 L232 158 L300 140" fill="none" stroke={STRASSE} strokeWidth={4} />
        <path d="M190 85 L214 172 L236 340" fill="none" stroke={STRASSE} strokeWidth={2} />
        <path d="M10 176 L150 168 L232 158" fill="none" stroke={STRASSE} strokeWidth={2} />
        <path d="M62 262 L112 240" fill="none" stroke={STRASSE} strokeWidth={2} />
        <path d="M250 85 L262 340" fill="none" stroke={STRASSE} strokeWidth={1.5} />
        {/* Route */}
        <path d={route} fill="none" stroke={F.grund} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        <path d={route} fill="none" stroke={FARBE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={62} cy={302} r={6} fill={F.grund} stroke={FARBE} strokeWidth={2.5} />
        <path d="M232 158 c-7 -8 -9 -12 -9 -16 a9 9 0 0 1 18 0 c0 4 -2 8 -9 16 z" fill={F.fehler} />
        <circle cx={232} cy={142} r={3} fill={F.grund} />
        {/* Suchfeld */}
        <rect x={26} y={94} width={248} height={28} rx={14} fill={F.grund} fillOpacity={0.92} stroke={F.linie} />
        <circle cx={42} cy={108} r={3.5} fill={FARBE} />
        <T x={52} y={111.5} g={10}>
          {s(en, 'Am Stadtpark', 'By the city park')}
        </T>
        <T x={262} y={111.5} g={8.5} f={F.dim} anker="end">
          {s(en, 'von: Lindenweg 4', 'from: 4 Linden Way')}
        </T>
        <rect x={238} y={292} width={36} height={22} rx={6} fill={F.grund} fillOpacity={0.9} stroke={F.linie} />
        <T x={256} y={306.5} g={8} f={F.leise} anker="middle" art="mono">
          3D
        </T>
      </g>

      {/* Verkehrsmittel */}
      {modi.map((m, i) => {
        const x = 28 + breiten.slice(0, i).reduce((a, b) => a + b + 4, 0);
        return (
          <g key={m}>
            <R x={x} y={336} b={breiten[i] ?? 48} h={22} r={11} f={i === 1 ? FARBE : F.flaeche} deckung={i === 1 ? 0.22 : 1} rand={i === 1 ? undefined : F.linie} />
            <T x={x + (breiten[i] ?? 48) / 2} y={350.5} g={9} f={i === 1 ? F.text : F.dim} anker="middle" w={i === 1 ? 500 : 400}>
              {m}
            </T>
          </g>
        );
      })}

      {/* Zusammenfassung */}
      <T x={28} y={386} g={14} w={500}>
        18 min
      </T>
      <T x={86} y={386} g={10} f={F.leise} art="mono">
        {s(en, '4,6 km', '4.6 km')}
      </T>
      <T x={28} y={402} g={8.5} f={F.dim}>
        {s(en, 'über den Uferweg · 42 m Anstieg', 'via the river path · 42 m climb')}
      </T>
      <R x={214} y={372} b={60} h={26} r={13} f={FARBE} deckung={0.9} />
      <T x={244} y={389} g={10} f={F.grund} anker="middle" w={600}>
        {s(en, 'Los', 'Go')}
      </T>

      {/* Hoehenprofil */}
      <R x={24} y={414} b={252} h={98} r={10} f={F.flaeche} rand={F.linie} />
      <T x={34} y={431} g={8.5} f={F.dim} w={500}>
        {s(en, 'HÖHENPROFIL', 'ELEVATION')}
      </T>
      <T x={266} y={431} g={8} f={F.dim} anker="end" art="mono">
        +42 m
      </T>
      <polygon points={[`${px0},${py0}`, ...pts.map(([x, y]) => `${x},${y}`), `${px1},${py0}`].join(' ')} fill={FARBE} fillOpacity={0.1} />
      {pts.slice(0, -1).map(([x, y], i) => {
        const n = pts[i + 1];
        return n ? <line key={i} x1={x} y1={y} x2={n[0]} y2={n[1]} stroke={steigung(i)} strokeWidth={2.2} strokeLinecap="round" /> : null;
      })}
      <line x1={px0} x2={px1} y1={py0} y2={py0} stroke={F.linie} />
      <T x={px0} y={506} g={7.5} f={F.dim} art="mono">
        0 km
      </T>
      <T x={px1} y={506} g={7.5} f={F.dim} anker="end" art="mono">
        {s(en, '4,6 km', '4.6 km')}
      </T>

      <TelefonReiter reiter={en ? ['Map', 'Route', 'Layers'] : ['Karte', 'Route', 'Ebenen']} aktiv={1} farbe={FARBE} />
    </Telefon>
  );
}
