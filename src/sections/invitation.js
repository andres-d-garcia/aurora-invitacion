import { esc, divider } from '../lib/dom.js';

/** Sección 3: invitación con trama, fecha, hora, lugar y dresscode. */
export function renderInvitation({ invitacion: inv }) {
  const d = inv.detalles;
  return `
    <section class="section invitation" id="invitacion" aria-labelledby="invitacion-titulo">
      <div class="container">
        <article class="invitation__card paper gold-frame" data-reveal>
          <p class="eyebrow">Invitación</p>
          <h2 class="section-title" id="invitacion-titulo">Noche de gala a bordo</h2>
          <p class="invitation__greeting">${esc(inv.saludo)}</p>
          <p>${esc(inv.mensaje)}</p>
          ${divider()}
          <div class="invitation__plot">
            ${inv.trama.map((p) => `<p>${esc(p)}</p>`).join('')}
          </div>
          <p class="invitation__signature">${esc(inv.firma)}<strong>${esc(inv.anfitriona)}</strong></p>
        </article>

        <div class="details">
          <div class="detail" data-reveal>
            <span class="eyebrow detail__label">Fecha</span>
            <span class="detail__value">${esc(d.fecha)}</span>
          </div>
          <div class="detail" data-reveal>
            <span class="eyebrow detail__label">Embarque</span>
            <span class="detail__value">${esc(d.hora)}</span>
          </div>
          <div class="detail" data-reveal>
            <span class="eyebrow detail__label">Puerto de embarque</span>
            <span class="detail__value">${esc(d.lugar.nombre)}</span>
            <p class="detail__text">${esc(d.lugar.direccion)}</p>
            <a class="btn" href="${esc(d.lugar.mapsUrl)}" target="_blank" rel="noopener">Ver en Google Maps</a>
          </div>
          <div class="detail" data-reveal>
            <span class="eyebrow detail__label">Dresscode</span>
            <span class="detail__value">${esc(d.dresscode.titulo)}</span>
            <p class="detail__text">${esc(d.dresscode.descripcion)}</p>
            <a class="btn" href="${esc(d.dresscode.pinterestUrl)}" target="_blank" rel="noopener">Inspiración en Pinterest</a>
          </div>
        </div>

        ${inv.rsvp?.url ? `
        <div class="invitation__rsvp" data-reveal>
          <a class="btn btn--seal" href="${esc(inv.rsvp.url)}" target="_blank" rel="noopener">${esc(inv.rsvp.texto)}</a>
        </div>` : ''}
      </div>
    </section>`;
}
