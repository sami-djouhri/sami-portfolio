import type { ReactNode } from 'react';

/**
 * Jede Ansicht bekommt die Sprache der Seite. Unter /en steht englischer Text
 * im Bild (Gate `scripts/en-pruefen.mjs` prueft auch SVG-Text und aria-label).
 */
export interface AnsichtProps {
  en?: boolean;
}

/** Waehlt den Text der Sprache: `s(en, 'Woche', 'Week')`. */
export function s(en: boolean | undefined, de: string, enText: string): string {
  return en ? enText : de;
}

/** Farben von Saganta, dunkles Thema. */
export const F = {
  grund: '#0a0907',
  tief: '#050403',
  flaeche: '#16130f',
  flaeche2: '#201c16',
  linie: '#2a251d',
  linieStark: '#6e6350',
  text: '#fbf3e6',
  leise: '#c2b6a2',
  dim: '#948a78',
  akzent: '#ffb000',
  akzentStark: '#ffe066',
  erfolg: '#8fe3a0',
  warnung: '#ffe14d',
  fehler: '#ff5a4e',
  blau: '#7aa2ff',
  kupfer: '#e0956b',
  tuerkis: '#4fd1c5',
  magenta: '#f178c8',
  salbei: '#b5c76a',
  violett: '#b48cff',
  himmel: '#6cc6f0',
  rosa: '#ff8fa3',
} as const;

const SANS = 'var(--font-sans), system-ui, sans-serif';
const MONO = 'var(--font-mono), ui-monospace, monospace';
const SERIF = 'var(--font-display), Georgia, serif';

/** Ungefaehre Breite eines Textes, fuer Chips und Ausrichtung. */
export function breite(text: string, groesse = 11): number {
  return text.length * groesse * 0.56;
}

export function T({
  x,
  y,
  children,
  g = 11,
  f = F.text,
  w = 400,
  art = 'sans',
  anker = 'start',
  deckung,
}: {
  x: number;
  y: number;
  children: ReactNode;
  /** Schriftgroesse */
  g?: number;
  /** Farbe */
  f?: string;
  /** Schriftgewicht */
  w?: number;
  art?: 'sans' | 'mono' | 'serif';
  anker?: 'start' | 'middle' | 'end';
  deckung?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={g}
      fill={f}
      fontWeight={w}
      fontFamily={art === 'mono' ? MONO : art === 'serif' ? SERIF : SANS}
      textAnchor={anker}
      opacity={deckung}
    >
      {children}
    </text>
  );
}

/** Ein Rechteck, wahlweise mit Rand. */
export function R({
  x,
  y,
  b,
  h,
  f = F.flaeche,
  r = 6,
  rand,
  deckung,
}: {
  x: number;
  y: number;
  b: number;
  h: number;
  f?: string;
  r?: number;
  rand?: string;
  deckung?: number;
}) {
  return (
    <rect x={x} y={y} width={b} height={h} rx={r} fill={f} stroke={rand} strokeWidth={rand ? 1 : undefined} opacity={deckung} />
  );
}

/** Eine Textzeile als Strich, wo der Wortlaut nichts beitraegt. */
export function Strich({ x, y, b, f = F.linieStark, h = 5 }: { x: number; y: number; b: number; f?: string; h?: number }) {
  return <rect x={x} y={y - h} width={b} height={h} rx={h / 2} fill={f} opacity={0.55} />;
}

/** Fortschritt: Spur und Fuellung. */
export function Balken({
  x,
  y,
  b,
  anteil,
  farbe = F.akzent,
  h = 6,
}: {
  x: number;
  y: number;
  b: number;
  anteil: number;
  farbe?: string;
  h?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={b} height={h} rx={h / 2} fill={F.flaeche2} />
      <rect x={x} y={y} width={Math.max(h, b * Math.min(1, anteil))} height={h} rx={h / 2} fill={farbe} />
    </g>
  );
}

/** Ein Chip mit Text, Breite aus dem Text. Gibt die Breite nicht zurueck, rechnet sie mit `breite()`. */
export function Chip({
  x,
  y,
  text,
  farbe = F.leise,
  voll = false,
  g = 10,
}: {
  x: number;
  y: number;
  text: string;
  farbe?: string;
  voll?: boolean;
  g?: number;
}) {
  const b = breite(text, g) + 16;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={b}
        height={g + 10}
        rx={(g + 10) / 2}
        fill={voll ? farbe : 'none'}
        fillOpacity={voll ? 0.16 : undefined}
        stroke={farbe}
        strokeOpacity={0.55}
      />
      <T x={x + b / 2} y={y + g + 3} g={g} f={farbe} anker="middle" w={500}>
        {text}
      </T>
    </g>
  );
}

/** Ankreuzfeld, leer oder abgehakt. */
export function Haken({ x, y, an = false, farbe = F.akzent, g = 12 }: { x: number; y: number; an?: boolean; farbe?: string; g?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={g} height={g} rx={3} fill={an ? farbe : 'none'} stroke={an ? farbe : F.linieStark} />
      {an ? (
        <path
          d={`M${x + g * 0.25} ${y + g * 0.52} l${g * 0.18} ${g * 0.18} l${g * 0.34} ${-g * 0.4}`}
          fill="none"
          stroke={F.grund}
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
    </g>
  );
}

/** Rundes Bild einer Person mit Initialen. */
export function Kopfbild({ x, y, r = 12, text, farbe = F.rosa }: { x: number; y: number; r?: number; text: string; farbe?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={farbe} fillOpacity={0.18} stroke={farbe} strokeOpacity={0.5} />
      <T x={x} y={y + r * 0.36} g={r * 0.85} f={farbe} anker="middle" w={500}>
        {text}
      </T>
    </g>
  );
}

/** Kleiner Punkt, etwa als Status oder Legende. */
export function Punkt({ x, y, f = F.akzent, r = 3.5 }: { x: number; y: number; f?: string; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={f} />;
}

/**
 * Das Fenster einer Web-App: Titelleiste mit drei Punkten und dem Namen der
 * App, darunter die Kopfzeile von Saganta (Name in der Farbe der App, rechts
 * der App-Wechsler). Inhalt beginnt bei y = 64.
 */
export function Fenster({
  titel,
  farbe = F.akzent,
  children,
  kopf = true,
  label,
}: {
  titel: string;
  farbe?: string;
  children: ReactNode;
  /** Kopfzeile der Suite zeigen (aus bei Werkzeugen ausserhalb von Saganta). */
  kopf?: boolean;
  /** Beschreibung fuer Vorleseprogramme. */
  label: string;
}) {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={label} className="block h-auto w-full">
      <defs>
        <clipPath id={`fenster-${titel.replace(/\W/g, '')}`}>
          <rect x="0.5" y="0.5" width="639" height="399" rx="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#fenster-${titel.replace(/\W/g, '')})`}>
        <rect x="0" y="0" width="640" height="400" fill={F.grund} />
        <rect x="0" y="0" width="640" height="28" fill={F.tief} />
        <circle cx="16" cy="14" r="4.5" fill="#3a332a" />
        <circle cx="30" cy="14" r="4.5" fill="#3a332a" />
        <circle cx="44" cy="14" r="4.5" fill="#3a332a" />
        <rect x="236" y="7" width="168" height="14" rx="7" fill={F.flaeche} />
        <T x={320} y={17.5} g={8.5} f={F.dim} anker="middle" art="mono">
          {titel}
        </T>
        {kopf ? (
          <g>
            <rect x="0" y="28" width="640" height="30" fill={F.grund} />
            <line x1="0" y1="58" x2="640" y2="58" stroke={F.linie} />
            <rect x="16" y="37" width="12" height="12" rx="3" fill={farbe} fillOpacity={0.9} />
            <T x={36} y={47} g={11.5} w={500}>
              {titel}
            </T>
            <T x={570} y={46.5} g={9} f={F.dim} art="mono" anker="end">
              saganta
            </T>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                {[0, 1, 2].map((j) => (
                  <rect key={j} x={604 + j * 5} y={37 + i * 5} width="3" height="3" rx="0.8" fill={F.leise} opacity={0.7} />
                ))}
              </g>
            ))}
            <circle cx="586" cy="43" r="7" fill={farbe} fillOpacity={0.2} stroke={farbe} strokeOpacity={0.5} />
          </g>
        ) : null}
        {children}
      </g>
      <rect x="0.5" y="0.5" width="639" height="399" rx="12" fill="none" stroke={F.linie} />
    </svg>
  );
}

/**
 * Ein Telefon mit App: Rahmen, Statusleiste, Kopfzeile mit dem Namen der App.
 * Inhalt beginnt bei y = 92, Breite des Bildschirms 268 ab x = 16.
 */
export function Telefon({
  titel,
  farbe = F.akzent,
  children,
  label,
}: {
  titel: string;
  farbe?: string;
  children: ReactNode;
  label: string;
}) {
  const id = `telefon-${titel.replace(/\W/g, '')}`;
  return (
    <svg viewBox="0 0 300 600" role="img" aria-label={label} className="block h-auto w-full">
      <defs>
        <clipPath id={id}>
          <rect x="16" y="16" width="268" height="568" rx="30" />
        </clipPath>
      </defs>
      <rect x="4" y="4" width="292" height="592" rx="40" fill="#121110" stroke="#34302a" strokeWidth="2" />
      <g clipPath={`url(#${id})`}>
        <rect x="16" y="16" width="268" height="568" fill={F.grund} />
        <T x={40} y={42} g={10} w={500}>
          9:41
        </T>
        <rect x="128" y="28" width="44" height="14" rx="7" fill="#000" />
        <rect x="244" y="33" width="18" height="9" rx="2.5" fill="none" stroke={F.leise} />
        <rect x="246" y="35" width="12" height="5" rx="1" fill={F.leise} />
        <rect x="30" y="58" width="14" height="14" rx="4" fill={farbe} fillOpacity={0.9} />
        <T x={52} y={70} g={14} w={500}>
          {titel}
        </T>
        <line x1="16" y1="84" x2="284" y2="84" stroke={F.linie} />
        {children}
        <rect x="112" y="570" width="76" height="4" rx="2" fill={F.leise} opacity={0.6} />
      </g>
    </svg>
  );
}

/** Eine Leiste am unteren Rand des Telefons mit Reitern. */
export function TelefonReiter({ reiter, aktiv, farbe }: { reiter: string[]; aktiv: number; farbe: string }) {
  const b = 268 / reiter.length;
  return (
    <g>
      <rect x="16" y="520" width="268" height="64" fill={F.tief} />
      <line x1="16" y1="520" x2="284" y2="520" stroke={F.linie} />
      {reiter.map((r, i) => (
        <g key={r}>
          <rect x={16 + i * b + b / 2 - 9} y="532" width="18" height="18" rx="5" fill={i === aktiv ? farbe : F.flaeche2} fillOpacity={i === aktiv ? 0.85 : 1} />
          <T x={16 + i * b + b / 2} y={564} g={9} f={i === aktiv ? F.text : F.dim} anker="middle">
            {r}
          </T>
        </g>
      ))}
    </g>
  );
}
