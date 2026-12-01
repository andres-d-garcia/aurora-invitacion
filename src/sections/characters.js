import { esc, compass, portrait } from '../lib/dom.js';

const card = (p) => `
  <li data-reveal>
    <a class="card" href="#/expediente/${esc(p.id)}" aria-label="Abrir expediente de ${esc(p.nombre)}">
      <div class="card__portrait">${portrait(p)}</div>
      <div class="card__body">
        <h4 class="card__name">${esc(p.nombre)}</h4>
        <span class="card__role">${esc(p.rol)}</span>
        ${p.etiqueta ? `<span class="tag">${esc(p.etiqueta)}</span>` : ''}
      </div>
    </a>
  </li>`;

const group = (title, list) =>
  list.length
    ? `<div class="characters__group">
         <h3 class="characters__group-title">${compass()}${esc(title)}${compass()}</h3>
         <ul class="gallery">${list.map(card).join('')}</ul>
       </div>`
    : '';

/** Sección 4: galería separada en Huéspedes y Staff. */
export function renderCharacters({ personajes: textos }, personajes) {
  const huespedes = personajes.filter((p) => p.grupo === 'huesped');
  const staff = personajes.filter((p) => p.grupo === 'staff');
  return `
    <section class="section characters" id="personajes" aria-labelledby="personajes-titulo">
      <div class="container container--wide">
        <p class="eyebrow" style="text-align:center">Manifiesto de a bordo</p>
        <h2 class="section-title" id="personajes-titulo">${esc(textos.titulo)}</h2>
        <p class="characters__intro">${esc(textos.intro)}</p>
        ${group(textos.tituloHuespedes, huespedes)}
        ${group(textos.tituloStaff, staff)}
      </div>
    </section>`;
}
