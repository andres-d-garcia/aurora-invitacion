// Ilustraciones vectoriales (SVG inline): nítidas en cualquier pantalla y sin
// peticiones extra. Los colores salen de las variables de tokens.css.

const round = (n) => Math.round(n * 100) / 100;

/** Contorno irregular de lacre derramado (determinista: siempre igual). */
function waxBlobPath() {
  const noise = [0, 2.2, -1.2, 1.6, -2.4, 1, 2.6, -0.8, 1.4, -2, 0.6, 2.4, -1.6, 1.8,
                 -0.4, 2, -2.2, 1.2, 0.4, -1.8, 2.8, -1, 1.6, -2.6, 0.8, 2.2, -1.4, 1];
  const pts = noise.map((n, i) => {
    const a = (i / noise.length) * Math.PI * 2;
    const r = 45 + n;
    return `${round(50 + r * Math.cos(a))},${round(50 + r * Math.sin(a))}`;
  });
  return `M${pts.join('L')}Z`;
}

/** Estrella-compás de 8 puntas centrada en (cx, cy). */
export function starPoints(cx, cy, long, short, inner) {
  return Array.from({ length: 16 }, (_, i) => {
    const a = (i * 22.5 - 90) * (Math.PI / 180);
    const r = i % 4 === 0 ? long : i % 2 === 0 ? short : inner;
    return `${round(cx + r * Math.cos(a))},${round(cy + r * Math.sin(a))}`;
  }).join(' ');
}

/**
 * Definiciones compartidas (degradados + símbolo del sello).
 * Se inserta una sola vez; luego se reutiliza con <use href="#wax-seal">.
 */
export const svgDefs = () => `
  <svg class="svg-defs" aria-hidden="true" focusable="false" width="0" height="0">
    <defs>
      <radialGradient id="wax-grad" cx="36%" cy="30%" r="78%">
        <stop offset="0" style="stop-color:var(--wax-400)"/>
        <stop offset="0.55" style="stop-color:var(--wax-500)"/>
        <stop offset="1" style="stop-color:var(--wax-700)"/>
      </radialGradient>
      <linearGradient id="gold-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style="stop-color:var(--gold-200)"/>
        <stop offset="0.5" style="stop-color:var(--gold-400)"/>
        <stop offset="1" style="stop-color:var(--gold-600)"/>
      </linearGradient>
      <symbol id="wax-seal" viewBox="0 0 100 100">
        <path d="${waxBlobPath()}" fill="url(#wax-grad)" stroke="var(--wax-700)" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="50" cy="50" r="33" fill="none" stroke="var(--wax-700)" stroke-width="2" opacity="0.85"/>
        <circle cx="50" cy="50" r="30.5" fill="none" stroke="var(--wax-400)" stroke-width="0.6" opacity="0.6"/>
        <polygon points="${starPoints(50, 50, 24, 13, 5)}" fill="url(#gold-grad)" stroke="var(--gold-600)" stroke-width="0.6" stroke-linejoin="round"/>
        <circle cx="50" cy="50" r="2.4" fill="var(--wax-700)"/>
        <ellipse cx="34" cy="28" rx="15" ry="6" fill="#fff" opacity="0.12" transform="rotate(-32 34 28)"/>
      </symbol>
    </defs>
  </svg>`;

/** Sello de lacre partido en dos mitades (para poder "romperlo"). */
export const waxSeal = () => `
  <span class="wax-seal__half wax-seal__half--l" data-seal-half="l">
    <svg viewBox="0 0 100 100"><use href="#wax-seal"/></svg>
  </span>
  <span class="wax-seal__half wax-seal__half--r" data-seal-half="r">
    <svg viewBox="0 0 100 100"><use href="#wax-seal"/></svg>
  </span>`;

/** Esquina Art Déco para marcos (se rota por CSS en cada esquina). */
export const decoCorner = (pos) => `
  <svg class="deco-corner deco-corner--${pos}" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M1 47V1h46" fill="none" stroke="currentColor" stroke-width="1"/>
    <path d="M7 47V7h40" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.7"/>
    <path d="M13 30V13h17" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.5"/>
    <rect x="3.2" y="3.2" width="5.6" height="5.6" transform="rotate(45 6 6)" fill="currentColor"/>
  </svg>`;

/** Transatlántico estilo Art Déco, de perfil, con sol radiante detrás. */
export function ship() {
  const rays = Array.from({ length: 15 }, (_, i) => {
    const a = Math.PI + (i / 14) * Math.PI;
    return `<line x1="${round(120 + 20 * Math.cos(a))}" y1="${round(84 + 20 * Math.sin(a))}" x2="${round(120 + 74 * Math.cos(a))}" y2="${round(84 + 74 * Math.sin(a))}"/>`;
  }).join('');
  const portholes = Array.from({ length: 18 }, (_, i) => `<circle cx="${44 + i * 9}" cy="94" r="1.5"/>`).join('');
  const windows = Array.from({ length: 14 }, (_, i) => `<rect x="${57 + i * 8.6}" y="75" width="4.2" height="3"/>`).join('');
  const funnels = [80, 106, 132].map((x) => `
      <polygon points="${x},65 ${x + 15},65 ${x + 12},32 ${x - 1},32" fill="var(--navy-800)"/>
      <polygon points="${x - 0.6},37 ${x + 12.6},37 ${x + 12.3},41 ${x - 0.3},41" fill="var(--gold-400)"/>`).join('');

  return `
  <svg class="ship" viewBox="0 0 240 132" role="img" aria-label="Ilustración del transatlántico Aurora">
    <g stroke="var(--gold-400)" stroke-width="0.7" opacity="0.55">${rays}</g>
    <path d="M86 84a34 34 0 0 1 68 0" fill="none" stroke="var(--gold-400)" stroke-width="1"/>
    <g stroke="var(--navy-800)" stroke-width="0.8" fill="none">
      <path d="M44 86 50 26M196 80 190 24"/>
      <path d="M50 26 L190 24" stroke-width="0.4"/>
    </g>
    ${funnels}
    <rect x="62" y="64" width="102" height="8" fill="var(--cream-50)" stroke="var(--navy-800)" stroke-width="0.9"/>
    <rect x="150" y="55" width="22" height="9" fill="var(--cream-50)" stroke="var(--navy-800)" stroke-width="0.9"/>
    <rect x="52" y="72" width="128" height="10" fill="var(--cream-50)" stroke="var(--navy-800)" stroke-width="0.9"/>
    <g fill="var(--navy-800)">${windows}</g>
    <path d="M18 84 Q16 98 32 108 L208 108 L228 78 Z" fill="var(--navy-800)"/>
    <path d="M30 103 L211 103 L208 108 L32 108 Z" fill="var(--wax-500)"/>
    <path d="M20 86 L226 80" stroke="var(--gold-400)" stroke-width="0.9"/>
    <g fill="var(--cream-100)">${portholes}</g>
    <g fill="none" stroke="var(--navy-800)" stroke-width="0.8" stroke-linecap="round">
      <path d="M4 114q8-4 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0"/>
      <path d="M20 121q8-4 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0" opacity="0.6"/>
      <path d="M44 128q8-3 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0" stroke="var(--gold-500)" opacity="0.7"/>
    </g>
  </svg>`;
}

/** Código de barras decorativo generado a partir de un texto (siempre igual para el mismo texto). */
export function barcode(text, { vertical = false } = {}) {
  let seed = [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rand = () => ((seed = (seed * 1103515245 + 12345) >>> 0) >>> 16) / 65536;
  let x = 0;
  const bars = [];
  for (let i = 0; i < 46; i++) {
    const w = 1 + Math.floor(rand() * 3);
    if (i % 2 === 0) bars.push(vertical
      ? `<rect x="0" y="${x}" width="20" height="${w}"/>`
      : `<rect x="${x}" y="0" width="${w}" height="20"/>`);
    x += w;
  }
  const vb = vertical ? `0 0 20 ${x}` : `0 0 ${x} 20`;
  return `<svg class="barcode" viewBox="${vb}" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true"><g fill="currentColor">${bars.join('')}</g></svg>`;
}
