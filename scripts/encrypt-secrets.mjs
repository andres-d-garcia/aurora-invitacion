import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { normalizePasscode, decryptPrivate } from '../src/lib/crypto.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const sourcePath = path.join(rootDir, 'src/data/personajes.local.json');
const outputPath = path.join(rootDir, 'src/data/personajes.json');

const ITERATIONS = 250_000;
const enc = new TextEncoder();

function toBase64(bytes) {
  return Buffer.from(bytes).toString('base64');
}

async function encryptPrivate(secretPayload, passcode, characterId) {
  const normalized = normalizePasscode(passcode);
  if (!normalized) {
    throw new Error(`Clave vacía para el personaje "${characterId}"`);
  }

  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));

  const keyMaterial = await globalThis.crypto.subtle.importKey(
    'raw',
    enc.encode(normalized),
    'PBKDF2',
    false,
    ['deriveKey'],
  );

  const key = await globalThis.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: ITERATIONS,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt'],
  );

  const plaintext = enc.encode(JSON.stringify(secretPayload));
  const ciphertext = new Uint8Array(
    await globalThis.crypto.subtle.encrypt(
      {
        name: 'AES-GCM',
        iv,
        additionalData: enc.encode(characterId),
      },
      key,
      plaintext,
    ),
  );

  return {
    v: 1,
    iter: ITERATIONS,
    salt: toBase64(salt),
    iv: toBase64(iv),
    ct: toBase64(ciphertext),
  };
}

if (!fs.existsSync(sourcePath)) {
  console.error(
    'Error: no existe src/data/personajes.local.json. Coloca ahí el archivo en texto plano antes de ejecutar npm run encrypt.',
  );
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
if (!Array.isArray(raw.personajes)) {
  console.error('Error: formato inválido en src/data/personajes.local.json');
  process.exit(1);
}

const encryptedList = [];
let verifiedCount = 0;

for (const p of raw.personajes) {
  if (!p.privado || !p.privado.clave) {
    throw new Error(`Falta privado.clave en el personaje "${p.id}"`);
  }

  const { clave, ...secretFields } = p.privado;
  const privadoCifrado = await encryptPrivate(secretFields, clave, p.id);

  // Verificación automática (sin imprimir secretos ni claves)
  const decrypted = await decryptPrivate(privadoCifrado, clave, p.id);
  assert.deepStrictEqual(decrypted, secretFields);

  const variant = `  ${clave.toUpperCase()}  `;
  const decryptedVariant = await decryptPrivate(privadoCifrado, variant, p.id);
  assert.deepStrictEqual(decryptedVariant, secretFields);

  await assert.rejects(
    () => decryptPrivate(privadoCifrado, 'clave-incorrecta-verificacion', p.id),
  );
  await assert.rejects(
    () => decryptPrivate(privadoCifrado, clave, `${p.id}-otro`),
  );

  const { privado: _removed, ...publicFields } = p;
  encryptedList.push({
    ...publicFields,
    privadoCifrado,
  });
  verifiedCount++;
}

const output = {
  _ayuda:
    'Los apartados confidenciales están cifrados con AES-256-GCM (PBKDF2-SHA256) usando la clave de cada personaje. Para editar secretos o claves, actualiza src/data/personajes.local.json (ignorado por Git) y ejecuta `npm run encrypt`.',
  personajes: encryptedList,
};

fs.writeFileSync(outputPath, JSON.stringify(output, null, 2) + '\n', 'utf8');
console.log(
  `✓ Cifrados y verificados ${verifiedCount}/${raw.personajes.length} expedientes en src/data/personajes.json (sin claves ni secretos en texto plano).`,
);
