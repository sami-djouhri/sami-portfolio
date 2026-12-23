import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

process.env.CAPTCHA_HMAC_KEY = 'test-schluessel-0123456789'; // gitleaks:allow (Testschluessel)
process.env.CAPTCHA_MAX_NUMBER = '500';

const sitzung = await import('../lib/admin-session.ts');
const captcha = await import('../lib/captcha.ts');

const GEHEIM = 'ein-langes-test-geheimnis';

test('Sitzung: frisch signiertes Token ist gueltig', async () => {
  const t = await sitzung.signSession(GEHEIM);
  assert.match(t, /^\d+\.[0-9a-f]{64}$/);
  assert.equal(await sitzung.verifySession(GEHEIM, t), true);
});

test('Sitzung: falscher Schluessel, veraenderte Signatur oder Ablauf werden abgewiesen', async () => {
  const t = await sitzung.signSession(GEHEIM);
  assert.equal(await sitzung.verifySession('anderes-geheimnis', t), false);
  const [exp, mac] = t.split('.');
  const kippen = mac.slice(0, -1) + (mac.endsWith('0') ? '1' : '0');
  assert.equal(await sitzung.verifySession(GEHEIM, `${exp}.${kippen}`), false);
  // Ablauf verlaengern ohne neue Signatur
  assert.equal(await sitzung.verifySession(GEHEIM, `${Number(exp) + 86_400_000}.${mac}`), false);
  const alt = await sitzung.signSession(GEHEIM, -1000);
  assert.equal(await sitzung.verifySession(GEHEIM, alt), false);
});

test('Sitzung: kaputte Formen werden abgewiesen, ohne zu werfen', async () => {
  for (const t of [undefined, null, '', '.', 'abc', '.deadbeef', 'Infinity.00', 'NaN.00', '123']) {
    assert.equal(await sitzung.verifySession(GEHEIM, t), false, String(t));
  }
});

test('Sitzung: Lebensdauer 24 Stunden', async () => {
  const vorher = Date.now();
  const exp = Number((await sitzung.signSession(GEHEIM)).split('.')[0]);
  assert.ok(Math.abs(exp - vorher - sitzung.SESSION_TTL_S * 1000) < 5000);
  assert.equal(sitzung.SESSION_TTL_S, 86_400);
});

test('Sitzung: Signierschluessel bevorzugt ADMIN_SESSION_SECRET vor dem Passwort', () => {
  const alt = { s: process.env.ADMIN_SESSION_SECRET, p: process.env.ADMIN_PASSWORD };
  try {
    process.env.ADMIN_PASSWORD = 'pw';
    delete process.env.ADMIN_SESSION_SECRET;
    assert.equal(sitzung.sessionSecret(), 'pw');
    process.env.ADMIN_SESSION_SECRET = 'sig';
    assert.equal(sitzung.sessionSecret(), 'sig');
    delete process.env.ADMIN_PASSWORD;
    delete process.env.ADMIN_SESSION_SECRET;
    assert.equal(sitzung.sessionSecret(), undefined);
  } finally {
    for (const [k, v] of [['ADMIN_SESSION_SECRET', alt.s], ['ADMIN_PASSWORD', alt.p]]) {
      if (v === undefined) delete process.env[k]; else process.env[k] = v;
    }
  }
});

test('safeEqual vergleicht genau', () => {
  assert.equal(sitzung.safeEqual('abc', 'abc'), true);
  assert.equal(sitzung.safeEqual('abc', 'abd'), false);
  assert.equal(sitzung.safeEqual('abc', 'abcd'), false);
  assert.equal(sitzung.safeEqual('', ''), true);
});

// ── Captcha ───────────────────────────────────────────────────────────
function loesen(ch) {
  for (let n = 0; n <= ch.maxnumber; n++) {
    if (createHash('sha256').update(ch.salt + n).digest('hex') === ch.challenge) return n;
  }
  throw new Error('nicht loesbar');
}
const kodieren = (o) => Buffer.from(JSON.stringify(o)).toString('base64');

test('Captcha: an mit Schluessel ab 16 Zeichen, Aufgabe hat Ablauf und Schwierigkeit', () => {
  assert.equal(captcha.captchaEnabled(), true);
  const ch = captcha.createChallenge();
  assert.equal(ch.algorithm, 'SHA-256');
  assert.equal(ch.maxnumber, 500);
  assert.match(ch.salt, /^[0-9a-f]{24}\?expires=\d+$/);
});

test('Captcha: geloeste Aufgabe gilt genau einmal', () => {
  const ch = captcha.createChallenge();
  const token = kodieren({ ...ch, number: loesen(ch) });
  assert.equal(captcha.captchaOk(token), true);
  assert.equal(captcha.captchaOk(token), false, 'Wiederholung muss scheitern');
});

test('Captcha: falsche Zahl, fremde Signatur, Zahl ausserhalb, falscher Algorithmus', () => {
  const ch = captcha.createChallenge();
  const n = loesen(ch);
  assert.equal(captcha.captchaOk(kodieren({ ...ch, number: (n + 1) % 501 })), false);
  assert.equal(captcha.captchaOk(kodieren({ ...ch, number: n, signature: '0'.repeat(64) })), false);
  assert.equal(captcha.captchaOk(kodieren({ ...ch, number: -1 })), false);
  assert.equal(captcha.captchaOk(kodieren({ ...ch, number: 501 })), false);
  assert.equal(captcha.captchaOk(kodieren({ ...ch, number: String(n) })), false);
  assert.equal(captcha.captchaOk(kodieren({ ...ch, number: n, algorithm: 'SHA-1' })), false);
  // die richtige Loesung geht danach noch (nichts davon hat sie verbraucht)
  assert.equal(captcha.captchaOk(kodieren({ ...ch, number: n })), true);
});

test('Captcha: selbst gebaute Aufgabe ohne Schluessel wird abgewiesen', () => {
  const salt = `abcdef?expires=${Math.floor(Date.now() / 1000) + 300}`;
  const challenge = createHash('sha256').update(salt + 7).digest('hex');
  assert.equal(captcha.captchaOk(kodieren({ algorithm: 'SHA-256', challenge, salt, signature: challenge, number: 7 })), false);
});

test('Captcha: abgelaufene Aufgabe wird abgewiesen', (t) => {
  const ch = captcha.createChallenge();
  const n = loesen(ch);
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() + 301_000 });
  try {
    assert.equal(captcha.captchaOk(kodieren({ ...ch, number: n })), false);
  } finally {
    t.mock.timers.reset();
  }
});

test('Captcha: Muell statt Token wirft nicht', () => {
  for (const t of [undefined, null, '', '%%%', Buffer.from('kein json').toString('base64'), kodieren(null), kodieren([1])]) {
    assert.equal(captcha.captchaOk(t), false, String(t));
  }
});
