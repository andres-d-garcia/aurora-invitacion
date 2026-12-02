import { esc, divider } from '../lib/dom.js';

/** Sección: álbum de la noche (bitácora del Aurora). */
export function renderAlbum({ album: a }) {
  return `
    <section class="section album" id="album" aria-labelledby="album-titulo" data-reveal>
      <div class="container">
        <article class="album-card paper gold-frame">
          <p class="eyebrow album-card__eyebrow">${esc(a.antetitulo)}</p>
          <h2 class="album-card__title" id="album-titulo">${esc(a.titulo)}</h2>
          ${divider()}
          <p class="album-card__text">${esc(a.texto)}</p>
          <a class="btn btn--seal" href="${esc(a.url)}" target="_blank" rel="noopener">
            ${esc(a.boton)}
          </a>
        </article>
      </div>
    </section>`;
}
