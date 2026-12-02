import { esc } from '../lib/dom.js';

/** Sección: reglas del juego estilo nota / post-it sobre mesa. */
export function renderRules({ reglas: r }) {
  return `
    <section class="section rules" id="reglas" aria-labelledby="reglas-titulo">
      <div class="container">
        <article class="rules-note paper" data-reveal>
          <span class="rules-note__tape" aria-hidden="true"></span>
          <h2 class="rules-note__title" id="reglas-titulo">${esc(r.titulo)}</h2>
          <ul class="rules-note__list">
            ${r.items.map((item) => `<li>${esc(item)}</li>`).join('')}
          </ul>
        </article>
      </div>
    </section>`;
}
