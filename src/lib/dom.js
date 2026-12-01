// Utilidades pequeñas para generar HTML de forma segura a partir de los datos.

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapa texto para insertarlo en HTML. */
export const esc = (value = '') => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

/** Iniciales para el monograma ("Condesa Isabella Valmont" → "IV"). */
export function initials(name = '') {
  const words = name.replace(/^(Dr\.|Dra\.|Capitán|Capitana|Condesa|Conde)\s+/i, '').split(/\s+/).filter(Boolean);
  return words.slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

/** Ruta de un archivo de /public que respeta el `base` de Vite. */
export const asset = (path) => (path ? import.meta.env.BASE_URL + path.replace(/^\//, '') : '');

/** Estrella-compás dorada (ornamento). Usa currentColor. */
export const compass = (extraClass = '') => `
  <svg class="compass ${extraClass}" viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="0.75" opacity="0.6"/>
    <path d="M24 2 L27.5 20.5 L46 24 L27.5 27.5 L24 46 L20.5 27.5 L2 24 L20.5 20.5 Z" fill="currentColor"/>
    <path d="M24 9 L25.6 22.4 L39 24 L25.6 25.6 L24 39 L22.4 25.6 L9 24 L22.4 22.4 Z" fill="currentColor" opacity="0.45" transform="rotate(45 24 24)"/>
    <circle cx="24" cy="24" r="2.2" fill="var(--navy-800)"/>
  </svg>`;

export const divider = () => `<div class="divider" aria-hidden="true">${compass()}</div>`;

/** Retrato o monograma de un personaje. */
export const portrait = (p) =>
  p.foto
    ? `<img src="${esc(asset(p.foto))}" alt="" loading="lazy" />`
    : `<span class="monogram" aria-hidden="true">${esc(initials(p.nombre))}</span>`;
