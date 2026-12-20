// Flache ESLint-Konfiguration (seit 2026-12-08). `next lint` gibt es in Next 16.5
// nicht mehr, `npm run lint` ruft eslint direkt. Regeln aus eslint-config-next
// (core-web-vitals + TypeScript), geprueft werden app/, lib/ und scripts/.
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default [
  ...nextVitals,
  ...nextTs,
  { ignores: ['.next/**', 'out/**', 'node_modules/**', 'public/**'] },
  // Die Mess- und Belegwerkzeuge laufen als CommonJS in einem Wegwerf-Container auf dem
  // Wirt (scripts/messen/auf-dem-wirt.sh), require() ist dort richtig.
  {
    files: ['scripts/messen/**/*.js', 'scripts/belege/**/*.js'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  // Oeffentliche Seiten verlinken ueber SeitenLink (ohne Vorabladen, Begruendung dort).
  {
    files: ['app/**/*.tsx'],
    ignores: ['app/components/SeitenLink.tsx', 'app/admin/**'],
    rules: {
      'no-restricted-imports': ['error', {
        paths: [{ name: 'next/link', message: 'SeitenLink aus app/components nehmen (laedt nicht vorab).' }],
      }],
    },
  },
];
