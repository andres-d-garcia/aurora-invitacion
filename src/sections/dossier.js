import { esc, portrait, divider } from '../lib/dom.js';
import { decryptPrivate } from '../lib/crypto.js';

/**
 * Sección 5: expediente de cada personaje.
 * Se abre como overlay al navegar a #/expediente/<id> (hash routing:
 * funciona en GitHub Pages y Netlify sin configuración de servidor).
 *
 * El apartado confidencial está cifrado con AES-256-GCM (PBKDF2-SHA256)
 * usando la clave de cada personaje, de modo que ni el repositorio ni el
 * bundle contienen claves ni secretos en texto plano.
 */

let root;
let lastFocus;

function renderSheet(p, t) {
  return `
    <article class="dossier__sheet paper gold-frame" role="document">
      <button class="dossier__close" type="button" data-close aria-label="${esc(t.cerrar)}">×</button>
      <header class="dossier__head">
        <span class="dossier__stamp">Expediente · ${p.grupo === 'staff' ? 'Tripulación' : 'Pasajero'}</span>
        <div class="dossier__portrait">${portrait(p)}</div>
        <h2 class="dossier__name" id="dossier-title">${esc(p.nombre)}</h2>
        <p class="dossier__role">${esc(p.rol)}</p>
        ${p.etiqueta ? `<span class="tag">${esc(p.etiqueta)}</span>` : ''}
      </header>

      ${divider()}

      <h3 class="dossier__section-title">${esc(t.etiquetaPublica)}</h3>
      <dl class="dossier__facts">
        <dt>Camarote</dt><dd>${esc(p.camarote)}</dd>
      </dl>
      ${p.lema ? `<blockquote class="dossier__quote">«${esc(p.lema)}»</blockquote>` : ''}
      <p>${esc(p.publico)}</p>

      <section class="private" aria-labelledby="private-title">
        <h3 class="dossier__section-title" id="private-title">${esc(t.etiquetaPrivada)}</h3>
        <form class="private__form" data-unlock>
          <p style="grid-column:1/-1;margin:0">${esc(t.instruccionClave)}</p>
          <label class="sr-only" for="clave">${esc(t.placeholderClave)}</label>
          <input class="private__input" id="clave" name="clave" type="password" autocomplete="off"
                 placeholder="${esc(t.placeholderClave)}" required />
          <button class="btn btn--seal" type="submit">${esc(t.botonDesbloquear)}</button>
          <p class="private__error" role="alert" data-error></p>
        </form>
        <div class="private__content" data-private hidden></div>
      </section>
    </article>`;
}

function renderPrivate(priv, t) {
  const item = (label, text) =>
    text ? `<div class="private__item"><h4 class="private__label">${esc(label)}</h4><p>${esc(text)}</p></div>` : '';
  const objetivos = priv.objetivos?.length
    ? `<div class="private__item"><h4 class="private__label">${esc(t.etiquetaObjetivos)}</h4>
         <ul>${priv.objetivos.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></div>`
    : '';
  return item(t.etiquetaSecreto, priv.secreto)
    + item(t.etiquetaMotivo, priv.motivo)
    + item(t.etiquetaCoartada, priv.coartada)
    + objetivos;
}

function open(p, t) {
  lastFocus = document.activeElement;
  root.innerHTML = renderSheet(p, t);
  root.hidden = false;
  document.body.classList.add('is-locked');
  root.scrollTop = 0;

  const form = root.querySelector('[data-unlock]');
  const button = form.querySelector('button[type="submit"]');
  const errorEl = form.querySelector('[data-error]');
  let busy = false;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;

    const rawValue = form.clave.value.trim();
    if (!rawValue) return;

    if (!globalThis.crypto?.subtle) {
      errorEl.textContent = 'Se requiere una conexión segura (HTTPS) para descifrar el expediente.';
      return;
    }

    busy = true;
    button.disabled = true;
    errorEl.textContent = '';

    try {
      const priv = await decryptPrivate(p.privadoCifrado, rawValue, p.id);
      const content = root.querySelector('[data-private]');
      content.innerHTML = renderPrivate(priv, t);
      content.hidden = false;
      form.remove();
    } catch {
      errorEl.textContent = t.errorClave;
      busy = false;
      button.disabled = false;
      form.clave.focus();
      form.clave.select();
    }
  });

  root.querySelector('[data-close]').focus();
}

function close() {
  if (root.hidden) return;
  root.hidden = true;
  root.innerHTML = '';
  document.body.classList.remove('is-locked');
  lastFocus?.focus?.();
}

/** Conecta el overlay con el hash de la URL. */
export function initDossier(personajes, textos) {
  root = document.querySelector('[data-dossier]');

  const route = () => {
    const match = location.hash.match(/^#\/expediente\/([\w-]+)/);
    const p = match && personajes.find((x) => x.id === match[1]);
    p ? open(p, textos) : close();
  };

  const goBack = () => {
    // Volvemos a la galería sin dejar el hash del expediente en el historial.
    history.replaceState(null, '', '#personajes');
    close();
  };

  root.addEventListener('click', (e) => {
    if (e.target === root || e.target.closest('[data-close]')) goBack();
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && !root.hidden && goBack());
  window.addEventListener('hashchange', route);
  route();
}
