import './styles/main.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import evento from './data/evento.json';
import { personajes } from './data/personajes.json';

import { renderHero } from './sections/hero.js';
import { renderInvitation } from './sections/invitation.js';
import { renderCountdown, initCountdown } from './sections/countdown.js';
import { renderCharacters } from './sections/characters.js';
import { renderRules } from './sections/rules.js';
import { renderAlbum } from './sections/album.js';
import { initDossier } from './sections/dossier.js';
import { initEnvelope } from './animations/envelope.js';
import { initReveal } from './animations/reveal.js';
import { esc } from './lib/dom.js';

gsap.registerPlugin(ScrollTrigger);

// ---- Render ----------------------------------------------------------------
document.title = evento.meta.tituloPagina;

document.querySelector('#app').innerHTML = `
  <main>
    ${renderHero(evento)}
    ${renderInvitation(evento)}
    ${renderCountdown(evento)}
    ${renderCharacters(evento, personajes)}
    ${renderRules(evento)}
    ${renderAlbum(evento)}
  </main>
  <footer class="section" style="text-align:center;padding-block:var(--space-7);color:var(--color-text-muted);font-size:var(--text-sm)">
    ${esc(evento.pie.texto)}
  </footer>
`;

initCountdown(evento.cuentaRegresiva);
initDossier(personajes, evento.expediente);

// ---- Animaciones -------------------------------------------------------------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion) {
  document.documentElement.classList.add('no-motion');
} else {
  document.documentElement.classList.add('js-motion');
  initEnvelope();
  initReveal();
  // Recalcular posiciones cuando terminen de cargar las fuentes web.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
