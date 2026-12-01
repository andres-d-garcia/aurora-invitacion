import { esc } from '../lib/dom.js';
import { ship, barcode, starPoints } from '../lib/illustrations.js';

const star = `<svg class="pass__star" viewBox="0 0 20 20" aria-hidden="true"><polygon points="${starPoints(10, 10, 9, 5, 2)}" fill="currentColor"/></svg>`;

const field = (label, value, mod = '') =>
  `<div class="pass__field ${mod}"><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`;

/** Boarding pass del Aurora, estilo Art Déco años 20. Todo el texto viene de evento.json. */
export function renderBoardingPass(bp) {
  return `
    <article class="pass" aria-label="${esc(bp.tipo)} · ${esc(bp.marca)}">
      <div class="pass__main">
        <header class="pass__band">
          <span class="pass__line">${esc(bp.naviera)}</span>
          <span class="pass__brand">${esc(bp.marca)}</span>
          <span class="pass__type">${star}${esc(bp.tipo)}${star}</span>
        </header>

        <p class="pass__tagline">${esc(bp.lema)} · <em>${esc(bp.sublema)}</em></p>

        <div class="pass__body">
          <figure class="pass__art">${ship()}</figure>
          <dl class="pass__fields">
            ${field('Pasajero', bp.pasajero, 'pass__field--wide')}
            ${field('Fecha', bp.fecha, 'pass__field--accent')}
            ${field('Embarque', bp.embarque)}
            ${field('Cubierta', bp.cubierta)}
            ${field('Camarote', bp.camarote)}
          </dl>
        </div>

        <footer class="pass__foot">
          <span class="pass__route">
            <strong>${esc(bp.origen.codigo)}</strong> ${esc(bp.origen.nombre)}
            <span aria-hidden="true">→</span>
            <strong>${esc(bp.destino.codigo)}</strong> ${esc(bp.destino.nombre)}
          </span>
          <span class="pass__barcode">${barcode(bp.codigo)}</span>
        </footer>
      </div>

      <aside class="pass__stub">
        <span class="pass__stub-class">${esc(bp.clase)}</span>
        <span class="pass__stub-date">${esc(bp.fecha)}</span>
        <span class="pass__stub-barcode">${barcode(bp.codigo + '-stub', { vertical: true })}</span>
        <span class="pass__stub-code">${esc(bp.codigo)}</span>
      </aside>
    </article>`;
}
