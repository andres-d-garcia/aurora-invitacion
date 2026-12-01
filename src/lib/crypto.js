/**
 * Cifrado / descifrado de expedientes confidenciales usando Web Crypto API
 * (PBKDF2-SHA256 + AES-256-GCM). Funciona de forma idéntica en navegadores
 * modernos y en Node.js 20+.
 */

const enc = new TextEncoder();
const dec = new TextDecoder();

/** Normaliza la clave: sin espacios, en minúsculas y sin acentos. */
export const normalizePasscode = (s) =>
  String(s)
    .replace(/\s+/g, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

function fromBase64(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function deriveKey(passcode, salt, iterations, usages) {
  const normalized = normalizePasscode(passcode);
  const keyMaterial = await globalThis.crypto.subtle.importKey(
    'raw',
    enc.encode(normalized),
    'PBKDF2',
    false,
    ['deriveKey'],
  );

  return globalThis.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    usages,
  );
}

/**
 * Descifra el bloque privado de un personaje con su clave.
 * Lanza error si la clave no corresponde (falla la etiqueta de autenticación GCM).
 */
export async function decryptPrivate(payload, passcode, characterId) {
  if (!payload || !payload.salt || !payload.iv || !payload.ct) {
    throw new Error('Expediente cifrado inválido');
  }
  const salt = fromBase64(payload.salt);
  const iv = fromBase64(payload.iv);
  const ct = fromBase64(payload.ct);
  const key = await deriveKey(passcode, salt, payload.iter || 250000, ['decrypt']);

  const plainBuf = await globalThis.crypto.subtle.decrypt(
    {
      name: 'AES-GCM',
      iv,
      additionalData: enc.encode(characterId),
    },
    key,
    ct,
  );

  return JSON.parse(dec.decode(plainBuf));
}
