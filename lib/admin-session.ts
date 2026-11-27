const encoder = new TextEncoder();

export const ADMIN_COOKIE = 'admin_session';

export function sessionSecret(): string | undefined {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD;
}

function toHex(buf: ArrayBuffer): string {
  const a = new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < a.length; i++) s += a[i]!.toString(16).padStart(2, '0');
  return s;
}

async function hmacHex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  return toHex(await crypto.subtle.sign('HMAC', key, encoder.encode(message)));
}

/** Zeitkonstanter Vergleich (kein Early-Exit). */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const SESSION_TTL_S = 24 * 3600;

/** Erzeugt ein signiertes Token `<expiry>.<hmac>` (Default-TTL 24 Stunden). */
export async function signSession(secret: string, ttlMs = SESSION_TTL_S * 1000): Promise<string> {
  const exp = String(Date.now() + ttlMs);
  return `${exp}.${await hmacHex(secret, exp)}`;
}

export async function verifySession(secret: string, token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  const dot = token.indexOf('.');
  if (dot < 1) return false;
  const exp = token.slice(0, dot);
  const mac = token.slice(dot + 1);
  const expNum = Number(exp);
  if (!Number.isFinite(expNum) || Date.now() > expNum) return false;
  return safeEqual(await hmacHex(secret, exp), mac);
}
