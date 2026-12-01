import { esc } from '../lib/dom.js';
import { svgDefs, waxSeal, decoCorner } from '../lib/illustrations.js';
import { renderBoardingPass } from './boarding-pass.js';

/**
 * Secciones 1 + 2: portada a pantalla completa con el sobre cerrado.
 * La misma escena se anima con scroll (animations/envelope.js): se rompe el
 * sello, se abre la solapa y sale el boarding pass, que termina centrado.
 *
 * Capas del sobre (de atrás hacia delante):
 *   back (forro) → pass → front (bolsillo en V) → flap (solapa) → seal
 */
export function renderHero({ portada, boardingPass }) {
  return `
    ${svgDefs()}
    <section class="hero" id="inicio" aria-label="Portada">
      <div class="hero__frame" aria-hidden="true">
        ${['tl', 'tr', 'bl', 'br'].map(decoCorner).join('')}
      </div>

      <header class="hero__heading" data-hero-heading>
        <p class="eyebrow">${esc(portada.antetitulo)}</p>
        <h1 class="hero__title">${esc(portada.titulo)}</h1>
      </header>

      <div class="hero__stage">
        <div class="envelope" data-envelope>
          <div class="envelope__back" data-env-part></div>
          <div class="envelope__pass" data-pass>${renderBoardingPass(boardingPass)}</div>
          <div class="envelope__front" data-env-part></div>
          <div class="envelope__flap" data-flap data-env-part>
            <div class="envelope__flap-face envelope__flap-face--out"></div>
            <div class="envelope__flap-face envelope__flap-face--in"></div>
          </div>
          <div class="wax-seal" data-seal aria-hidden="true">${waxSeal()}</div>
        </div>
      </div>

      <p class="hero__hint" data-hint>
        <span>${esc(portada.indicacion)}</span>
        <span class="hero__hint-arrow" aria-hidden="true"></span>
      </p>
      <p class="hero__hint hero__hint--end" data-hint-end>
        <span>${esc(portada.indicacionFinal)}</span>
        <span class="hero__hint-arrow" aria-hidden="true"></span>
      </p>
    </section>`;
}
