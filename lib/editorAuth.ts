import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const EDITOR_COOKIE = 'criterio_editor_session';

/** Duración de la sesión editorial: 24 horas. */
export const SESSION_MAX_AGE = 60 * 60 * 24;

const SESSION_TTL_MS = SESSION_MAX_AGE * 1000;
const SESSION_PREFIX = 'editor';

function getEditorPassword(): string {
  return process.env.EDITOR_PASSWORD || '123';
}

function hash(value: string): Buffer {
  return createHash('sha256').update(value).digest();
}

function safeEqual(a: string, b: string): boolean {
  return timingSafeEqual(hash(a), hash(b));
}

function sign(payload: string): string {
  return createHmac('sha256', getEditorPassword()).update(payload).digest('hex');
}

/** Compara la contraseña recibida con EDITOR_PASSWORD en tiempo constante. */
export function isValidEditorPassword(candidate: string): boolean {
  return safeEqual(candidate, getEditorPassword());
}

/** Crea un token firmado con caducidad de 24 horas. */
export function createSessionToken(now: number = Date.now()): string {
  const expiresAt = now + SESSION_TTL_MS;
  const payload = `${SESSION_PREFIX}.${expiresAt}`;
  return `${payload}.${sign(payload)}`;
}

/** Verifica la firma y la caducidad del token de sesión. */
export function isValidSessionToken(
  token: string | null | undefined
): boolean {
  if (!token) {
    return false;
  }

  const parts = token.split('.');
  if (parts.length !== 3) {
    return false;
  }

  const [prefix, expiresRaw, signature] = parts;
  if (prefix !== SESSION_PREFIX) {
    return false;
  }

  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) {
    return false;
  }

  return safeEqual(signature, sign(`${prefix}.${expiresRaw}`));
}
