// Sprach-Routing, Beschreibungskuerzung und die Stimmigkeit der Werkdaten.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const i18n = await import('../lib/i18n/config.ts');
const { kurzbeschreibung, BESCHREIBUNG_MAX } = await import('../lib/seo.ts');
const { cvPdfPfad, CV_DATEIEN } = await import('../lib/cv-dateien.ts');
const { PROJECTS, getProject, FEATURED_PROJECT_IDS } = await import('../lib/projects.ts');
const { SAGANTA_APPS, nachbarn, appRoute } = await import('../lib/saganta-apps.ts');
const { GITHUB_REPOS } = await import('../lib/github.ts');

// ── Sprache ───────────────────────────────────────────────────────────
test('localePath: Praefix, englische Slugs, Fremdes bleibt', () => {
  assert.equal(i18n.localePath('de', '/'), '/de');
  assert.equal(i18n.localePath('en', '/'), '/en');
  assert.equal(i18n.localePath('de', '/projekte'), '/de/projekte');
  assert.equal(i18n.localePath('en', '/projekte'), '/en/projects');
  assert.equal(i18n.localePath('en', '/projekte/lager'), '/en/projects/lager');
  assert.equal(i18n.localePath('en', 'kontakt'), '/en/contact');
  assert.equal(i18n.localePath('en', '/toolbox'), '/en/toolbox');
  assert.equal(i18n.localePath('en', '/de/projekte'), '/de/projekte', 'schon praefixiert bleibt');
  for (const fremd of ['https://example.invalid/x', 'http://example.invalid', 'mailto:a@example.invalid', '#kontakt']) {
    assert.equal(i18n.localePath('en', fremd), fremd);
  }
});

test('EN_SLUGS: hin und zurueck eindeutig, keine entfallenen Seiten', () => {
  for (const [de, en] of Object.entries(i18n.EN_SLUGS)) {
    assert.equal(i18n.EN_SLUGS_REVERSE[en], de);
    assert.match(en, /^[a-z-]+$/);
  }
  assert.equal(new Set(Object.values(i18n.EN_SLUGS)).size, Object.keys(i18n.EN_SLUGS).length);
  for (const weg of ['notizen', 'jetzt', 'uber-mich']) assert.ok(!(weg in i18n.EN_SLUGS), weg);
});

test('localeFromPath und asLocale fallen auf Deutsch zurueck', () => {
  assert.equal(i18n.localeFromPath('/en/projects'), 'en');
  assert.equal(i18n.localeFromPath('/fr/x'), 'de');
  assert.equal(i18n.localeFromPath(''), 'de');
  assert.equal(i18n.asLocale(undefined), 'de');
  assert.equal(i18n.isLocale('en'), true);
  assert.equal(i18n.isLocale('EN'), false);
});

test('localeAlternates: kanonische Adresse je Sprache, hreflang mit englischem Slug', () => {
  const en = i18n.localeAlternates('en', '/projekte/lager');
  assert.equal(en.canonical, '/en/projects/lager');
  assert.equal(en.languages.de, '/de/projekte/lager');
  assert.equal(en.languages.en, '/en/projects/lager');
  assert.ok('x-default' in en.languages);
  assert.equal(i18n.localeAlternates('de', '').canonical, '/de');
});

// ── Beschreibung ──────────────────────────────────────────────────────
test('kurzbeschreibung: kurzer Text bleibt, Leerraum wird eine Zeile', () => {
  assert.equal(kurzbeschreibung('  Ein   kurzer\nText. '), 'Ein kurzer Text.');
});

test('kurzbeschreibung: nie laenger als die Grenze, nie mitten im Wort', () => {
  const wort = 'Wort ';
  for (let n = 30; n < 80; n++) {
    const text = (wort.repeat(n) + 'Ende').trim();
    const k = kurzbeschreibung(text);
    assert.ok(k.length <= BESCHREIBUNG_MAX + 1, `${k.length}`);
    if (text.length > BESCHREIBUNG_MAX) assert.match(k, /Wort…$/);
  }
});

test('kurzbeschreibung: Satzende im letzten Viertel gewinnt, ohne Auslassungszeichen', () => {
  const text = 'a'.repeat(130) + '. Danach kommt noch ein langer zweiter Satz mit vielen Woertern.';
  assert.equal(kurzbeschreibung(text), 'a'.repeat(130) + '.');
});

test('kurzbeschreibung: Satzzeichen vor dem Schnitt fallen weg', () => {
  const text = 'x'.repeat(140) + ', ' + 'y'.repeat(40);
  assert.equal(kurzbeschreibung(text), 'x'.repeat(140) + '…');
});

// ── Lebenslauf-Dateien ────────────────────────────────────────────────
test('cvPdfPfad: jede Sprache und Fassung hat genau eine Datei', () => {
  assert.equal(cvPdfPfad('de'), '/cv/de.pdf');
  assert.equal(cvPdfPfad('en', 'kompakt'), '/cv/en-kompakt.pdf');
  assert.equal(new Set(CV_DATEIEN.map((d) => d.datei)).size, CV_DATEIEN.length);
  for (const d of CV_DATEIEN) assert.match(d.downloadName, /^[A-Za-z0-9-]+\.pdf$/);
});

// ── Werkdaten ─────────────────────────────────────────────────────────
test('Arbeiten: Kennungen eindeutig und ASCII (Umlaut in der Kennung = 404)', () => {
  const ids = PROJECTS.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/, id);
  for (const f of FEATURED_PROJECT_IDS) assert.ok(getProject(f), f);
  assert.equal(getProject('gibt-es-nicht'), undefined);
});

test('Saganta-Apps: Kennungen eindeutig, jede App erreicht eine Arbeit', () => {
  const ids = SAGANTA_APPS.map((a) => a.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const a of SAGANTA_APPS) {
    const ziel = appRoute(a).replace('/projekte/', '');
    assert.ok(getProject(ziel), `${a.id} -> ${ziel} ohne Arbeit`);
    assert.match(a.farbe, /^#[0-9a-f]{6}$/i, a.id);
    assert.ok(a.kurz.de && a.kurz.en && a.kurz.de !== a.kurz.en, `${a.id}: kurz`);
    assert.equal(a.funktionen.de.length, a.funktionen.en.length, `${a.id}: funktionen`);
  }
});

test('Saganta-Apps: jede Verbindung zeigt auf eine bestehende andere App', () => {
  const ids = new Set(SAGANTA_APPS.map((a) => a.id));
  for (const a of SAGANTA_APPS) {
    for (const v of a.verbindungen) {
      assert.ok(v.mit.length > 0, `${a.id}: leere Verbindung`);
      for (const m of v.mit) {
        assert.ok(ids.has(m), `${a.id} -> ${m} unbekannt`);
        assert.notEqual(m, a.id, `${a.id} mit sich selbst`);
      }
    }
  }
});

test('nachbarn: Verbindungen gelten in beide Richtungen, ohne sich selbst', () => {
  for (const a of SAGANTA_APPS) {
    const n = nachbarn(a.id).map((x) => x.id);
    assert.ok(!n.includes(a.id));
    for (const b of n) assert.ok(nachbarn(b).some((x) => x.id === a.id), `${a.id} <-> ${b}`);
  }
  assert.deepEqual(nachbarn('gibt-es-nicht'), []);
});

test('GitHub-Repos: jedes zeigt auf eine Arbeit (nur diese Seite selbst nicht), zweisprachig', () => {
  const namen = GITHUB_REPOS.map((r) => r.name);
  assert.equal(new Set(namen).size, namen.length);
  assert.deepEqual(GITHUB_REPOS.filter((r) => !r.arbeit).map((r) => r.name), ['sami-portfolio']);
  for (const r of GITHUB_REPOS) {
    if (r.arbeit) assert.ok(getProject(r.arbeit), `${r.name} -> ${r.arbeit}`);
    assert.ok(r.satz.de && r.satz.en && r.satz.de !== r.satz.en, r.name);
  }
});

test('Kein Gedankenstrich in sichtbaren Werktexten', () => {
  const texte = [];
  for (const p of PROJECTS) texte.push(p.title, p.tagline, p.description, p.taglineEn ?? '', p.descriptionEn ?? '');
  for (const a of SAGANTA_APPS) texte.push(a.kurz.de, a.kurz.en, a.satz.de, a.satz.en, ...a.funktionen.de, ...a.funktionen.en);
  const mit = texte.filter((t) => /[–—]/.test(t));
  assert.deepEqual(mit, []);
});
