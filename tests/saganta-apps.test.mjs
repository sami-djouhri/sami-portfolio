// Lebensbereiche und Technik je Karte (lib/saganta-apps.ts).
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { appsNachBereich, LEBENSBEREICHE, SAGANTA_APPS, technik } from '../lib/saganta-apps.ts';

test('jede App steht in genau einem Lebensbereich', () => {
  const gruppen = appsNachBereich();
  const alle = gruppen.flatMap((g) => g.apps.map((a) => a.id));
  assert.equal(alle.length, SAGANTA_APPS.length);
  assert.deepEqual([...alle].sort(), SAGANTA_APPS.map((a) => a.id).sort());
  assert.equal(new Set(alle).size, alle.length);
});

test('kein Lebensbereich ist leer und jeder hat beide Sprachen', () => {
  for (const b of LEBENSBEREICHE) {
    assert.ok(b.apps.length > 0, b.kennung);
    assert.ok(b.name.de && b.name.en, b.kennung);
  }
});

test('Technik: Python vorn, dann Oberflaeche, dann Kotlin, hoechstens drei', () => {
  assert.deepEqual(technik(['SvelteKit', 'FastAPI', 'SQLite', 'Kotlin']), ['Python', 'SvelteKit', 'Kotlin']);
  assert.deepEqual(technik(['React', 'FastAPI', 'SQLite', 'Kotlin']), ['Python', 'React', 'Kotlin']);
  assert.deepEqual(technik(['FastAPI', 'SQLite']), ['Python', 'SQLite']);
  assert.deepEqual(technik(['Kotlin', 'Stockfish', 'FastAPI']), ['Python', 'Kotlin', 'Stockfish']);
});

test('Technik nennt Python nur, wo der Stapel FastAPI traegt', () => {
  assert.deepEqual(technik(['MapLibre', 'Valhalla', 'OpenTripPlanner', 'Kotlin']), ['MapLibre', 'Kotlin', 'Valhalla']);
  assert.deepEqual(technik([]), []);
});

test('keine App nennt mehr Linux als Plattform', () => {
  for (const a of SAGANTA_APPS) assert.ok(!a.plattformen.includes('linux'), a.id);
});
