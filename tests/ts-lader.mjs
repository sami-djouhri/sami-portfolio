// Laedt lib/*.ts fuer `node --test` ohne Bau: Node 20 kennt kein TypeScript,
// deshalb uebersetzt dieser Hook jede .ts-Datei mit dem vorhandenen
// `typescript`-Paket (nur Typen entfernen, keine Pruefung) und loest den
// Pfad-Alias `@/` wie tsconfig.json auf. Eingebunden per
//   node --import ./tests/ts-lader.mjs --test tests/
import { register } from 'node:module';

register('./ts-hooks.mjs', import.meta.url);
