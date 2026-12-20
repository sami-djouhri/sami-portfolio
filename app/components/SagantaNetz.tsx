import type { Locale } from '@/lib/i18n/config';
import { appName, SAGANTA_APPS } from '@/lib/saganta-apps';

export function SagantaNetz({ locale }: { locale: Locale }) {
  const en = locale === 'en';
  const n = SAGANTA_APPS.length;
  const mitte = 300;
  const radius = 168;
  const lage = new Map(
    SAGANTA_APPS.map((a, i) => {
      const w = (i / n) * Math.PI * 2 - Math.PI / 2;
      return [a.id, { x: mitte + Math.cos(w) * radius, y: mitte + Math.sin(w) * radius, w }];
    }),
  );

  const kanten: { von: string; nach: string; farbe: string }[] = [];
  const gesehen = new Set<string>();
  for (const a of SAGANTA_APPS) {
    for (const v of a.verbindungen) {
      for (const m of v.mit) {
        const schluessel = [a.id, m].sort().join('|');
        if (gesehen.has(schluessel) || !lage.has(m)) continue;
        gesehen.add(schluessel);
        kanten.push({ von: a.id, nach: m, farbe: a.farbe });
      }
    }
  }

  return (
    <svg
      viewBox="0 0 600 600"
      role="img"
      aria-label={
        en
          ? 'How the Saganta apps are connected: each arc is a link in the data, such as Stock to Shopping list or Contacts to Calendar.'
          : 'Wie die Apps von Saganta verbunden sind: jeder Bogen ist eine Verbindung in den Daten, etwa Lager zu Einkaufsliste oder Kontakte zu Kalender.'
      }
      className="block h-auto w-full"
    >
      <circle cx={mitte} cy={mitte} r={radius} fill="none" stroke="#26282f" strokeDasharray="2 6" />
      {kanten.map((k) => {
        const a = lage.get(k.von)!;
        const b = lage.get(k.nach)!;
        const cx = mitte + ((a.x + b.x) / 2 - mitte) * 0.25;
        const cy = mitte + ((a.y + b.y) / 2 - mitte) * 0.25;
        return (
          <path
            key={`${k.von}-${k.nach}`}
            d={`M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`}
            fill="none"
            stroke={k.farbe}
            strokeOpacity={0.45}
            strokeWidth={1.4}
          />
        );
      })}
      {SAGANTA_APPS.map((a) => {
        const p = lage.get(a.id)!;
        const aussen = { x: mitte + Math.cos(p.w) * (radius + 22), y: mitte + Math.sin(p.w) * (radius + 22) };
        const cos = Math.cos(p.w);
        const anker = cos > 0.25 ? 'start' : cos < -0.25 ? 'end' : 'middle';
        return (
          <g key={a.id}>
            <circle cx={p.x} cy={p.y} r={9} fill="#0b0c0e" stroke={a.farbe} strokeWidth={2} />
            <circle cx={p.x} cy={p.y} r={3.5} fill={a.farbe} />
            <text
              x={aussen.x}
              y={aussen.y + 4}
              textAnchor={anker}
              fontSize={15}
              fill="#ece9e0"
              fontFamily="var(--font-sans), system-ui, sans-serif"
            >
              {appName(a, locale)}
            </text>
          </g>
        );
      })}
      <text x={mitte} y={mitte - 4} textAnchor="middle" fontSize={30} fill="#ece9e0" fontFamily="var(--font-display), Georgia, serif">
        Saganta
      </text>
      <text x={mitte} y={mitte + 18} textAnchor="middle" fontSize={11} fill="#8f9199" fontFamily="var(--font-mono), monospace">
        {en ? 'one account' : 'ein Konto'}
      </text>
    </svg>
  );
}
