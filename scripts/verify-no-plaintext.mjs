import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.resolve(__dirname, '../src/data/personajes.json');

const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
if (!Array.isArray(data.personajes) || data.personajes.length === 0) {
  console.error('Error: src/data/personajes.json no contiene una lista válida de personajes.');
  process.exit(1);
}

for (const p of data.personajes) {
  if ('privado' in p || 'clave' in p) {
    console.error(
      `Error de seguridad: "${p.id}" contiene datos sin cifrar en src/data/personajes.json. Ejecuta "npm run encrypt" antes de compilar o subir.`,
    );
    process.exit(1);
  }
  const c = p.privadoCifrado;
  if (!c || c.v !== 1 || !c.salt || !c.iv || !c.ct) {
    console.error(
      `Error de seguridad: "${p.id}" no tiene un bloque privadoCifrado válido en src/data/personajes.json.`,
    );
    process.exit(1);
  }
}

console.log(`✓ Verificación de seguridad OK: ${data.personajes.length} expedientes cifrados, cero secretos en texto plano.`);
