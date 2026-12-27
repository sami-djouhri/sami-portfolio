import { breite, F, Fenster, R, s, T, type AnsichtProps } from './kit';

/**
 * Saganta nach der Anmeldung: oben ein Streifen „Heute“ mit Terminen,
 * Aufgaben und einer Frist, darunter das Raster aller Apps der Suite in
 * ihren Farben (Reihenfolge und Farben wie in lib/saganta-apps.ts).
 */
type Paar = [string, string];

const APPS: { name: Paar; farbe: string }[] = [
  { name: ['Kalender', 'Calendar'], farbe: '#7aa2ff' },
  { name: ['Aufgaben', 'Tasks'], farbe: '#ffb000' },
  { name: ['Kontakte', 'Contacts'], farbe: '#ff8fa3' },
  { name: ['Notizen', 'Notes'], farbe: '#b5c76a' },
  { name: ['Post', 'Mail'], farbe: '#e0956b' },
  { name: ['Nachrichten', 'News'], farbe: '#6cc6f0' },
  { name: ['Projekte', 'Projects'], farbe: '#b48cff' },
  { name: ['Tagebuch', 'Journal'], farbe: '#f178c8' },
  { name: ['Fitness', 'Fitness'], farbe: '#8fe3a0' },
  { name: ['MealPrep', 'MealPrep'], farbe: '#ff7a00' },
  { name: ['Lager', 'Stock'], farbe: '#4fd1c5' },
  { name: ['Einkaufsliste', 'Shopping list'], farbe: '#ffe14d' },
  { name: ['Finanzen', 'Finances'], farbe: '#9ad17a' },
  { name: ['Medien', 'Media'], farbe: '#ff5a4e' },
  { name: ['Wissen', 'Knowledge'], farbe: '#ffe066' },
  { name: ['Bibliothek', 'Library'], farbe: '#c8884a' },
  { name: ['Karten', 'Maps'], farbe: '#59d3a8' },
  { name: ['Schach', 'Chess'], farbe: '#c2b6a2' },
];

const HEUTE: { zeit: string; zeitEn: string; text: Paar; app: Paar; farbe: string }[] = [
  { zeit: '09:00', zeitEn: '9 am', text: ['Planung Woche', 'Plan the week'], app: ['Kalender', 'Calendar'], farbe: '#7aa2ff' },
  { zeit: '13:00', zeitEn: '1 pm', text: ['Erika Muster zurückrufen', 'Call back Erika Muster'], app: ['Aufgaben', 'Tasks'], farbe: '#ffb000' },
  { zeit: '15.01.', zeitEn: 'Jan 15', text: ['Kündigung Stadtwerke', 'Stadtwerke notice period'], app: ['Post', 'Mail'], farbe: '#e0956b' },
];

export default function Saganta({ en }: AnsichtProps) {
  const w = (p: Paar) => (en ? p[1] : p[0]);
  const spalten = 7;
  const zb = 608 / spalten;
  return (
    <Fenster
      titel={s(en, 'Übersicht', 'Overview')}
      farbe={F.akzent}
      label={s(
        en,
        'Übersicht der Saganta-Suite nach der Anmeldung: Streifen Heute und das Raster der Apps, erfundene Daten',
        'Overview of the Saganta suite after sign-in: a today strip and the grid of apps, invented data',
      )}
    >
      <T x={16} y={84} g={13} w={500}>
        {s(en, 'Guten Morgen, Erika', 'Good morning, Erika')}
      </T>
      <T x={624} y={84} g={9} f={F.dim} anker="end">
        {s(en, 'Mittwoch, 9. Dezember · Arbeitstag', 'Wednesday, 9 December · work day')}
      </T>

      {/* Heute */}
      <R x={16} y={94} b={608} h={50} r={10} f={F.flaeche} rand={F.linie} />
      <T x={28} y={123} g={10} w={600} f={F.akzent}>
        {s(en, 'Heute', 'Today')}
      </T>
      {HEUTE.map((h, i) => {
        const x = 86 + i * 180;
        return (
          <g key={h.zeit}>
            <rect x={x} y={102} width={2.5} height={34} rx={1} fill={h.farbe} />
            <T x={x + 10} y={115} g={8.5} f={h.farbe} art="mono">
              {en ? h.zeitEn : h.zeit}
            </T>
            <T x={x + 10 + breite(en ? h.zeitEn : h.zeit, 8.5) + 6} y={115} g={8} f={F.dim}>
              {w(h.app)}
            </T>
            <T x={x + 10} y={130} g={9.5} w={500}>
              {w(h.text)}
            </T>
          </g>
        );
      })}

      {/* Apps */}
      <T x={16} y={166} g={8.5} f={F.dim} w={600}>
        {s(en, 'APPS', 'APPS')}
      </T>
      {APPS.map((a, i) => {
        const spalte = i % spalten;
        const zeile = Math.floor(i / spalten);
        const cx = 16 + spalte * zb + zb / 2;
        const y = 176 + zeile * 70;
        return (
          <g key={a.name[0]}>
            <R x={cx - zb / 2 + 3} y={y} b={zb - 6} h={64} r={9} f={F.flaeche} />
            <rect x={cx - 16} y={y + 8} width={32} height={32} rx={9} fill={a.farbe} fillOpacity={0.18} stroke={a.farbe} strokeOpacity={0.6} />
            <T x={cx} y={y + 29} g={14} f={a.farbe} anker="middle" w={600}>
              {w(a.name).charAt(0)}
            </T>
            <T x={cx} y={y + 55} g={9} f={F.leise} anker="middle">
              {w(a.name)}
            </T>
          </g>
        );
      })}
    </Fenster>
  );
}
