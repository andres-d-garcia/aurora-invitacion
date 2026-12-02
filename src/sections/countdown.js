import { esc, divider } from '../lib/dom.js';

const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

/** Sección: cuenta regresiva estilo tablero de salidas de puerto. */
export function renderCountdown({ cuentaRegresiva: c }) {
  const units = [
    ['dias', c.etiquetas.dias],
    ['horas', c.etiquetas.horas],
    ['minutos', c.etiquetas.minutos],
    ['segundos', c.etiquetas.segundos],
  ];

  return `
    <section class="section countdown" id="cuenta-regresiva" aria-labelledby="cuenta-titulo" data-reveal>
      <div class="container">
        <h2 class="section-title countdown__title" id="cuenta-titulo">${esc(c.titulo)}</h2>
        ${divider()}
        <div class="countdown__board" data-countdown>
          <div class="countdown__grid" data-countdown-grid>
            ${units
              .map(
                ([key, label]) => `
              <div class="countdown__card">
                <div class="countdown__slot">
                  <span class="countdown__value" data-unit="${key}">00</span>
                </div>
                <span class="countdown__label">${esc(label)}</span>
              </div>`,
              )
              .join('')}
          </div>
          <p class="countdown__departed" data-countdown-departed hidden>${esc(c.mensajeZarpado)}</p>
        </div>
      </div>
    </section>`;
}

/** Inicia el temporizador único de la cuenta regresiva. */
export function initCountdown(c) {
  const root = document.querySelector('[data-countdown]');
  if (!root) return;

  const grid = root.querySelector('[data-countdown-grid]');
  const departed = root.querySelector('[data-countdown-departed]');
  const els = {
    dias: root.querySelector('[data-unit="dias"]'),
    horas: root.querySelector('[data-unit="horas"]'),
    minutos: root.querySelector('[data-unit="minutos"]'),
    segundos: root.querySelector('[data-unit="segundos"]'),
  };

  const targetMs = Date.parse(c.fechaObjetivo);
  let timerId = null;

  const setUnit = (el, next) => {
    if (!el || el.textContent === next) return;
    el.textContent = next;
    el.classList.remove('is-ticking');
    void el.offsetWidth;
    el.classList.add('is-ticking');
  };

  const update = () => {
    const diff = targetMs - Date.now();
    if (Number.isNaN(targetMs) || diff <= 0) {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
      grid.hidden = true;
      departed.hidden = false;
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const dias = Math.floor(totalSeconds / 86400);
    const horas = Math.floor((totalSeconds % 86400) / 3600);
    const minutos = Math.floor((totalSeconds % 3600) / 60);
    const segundos = totalSeconds % 60;

    setUnit(els.dias, pad(dias));
    setUnit(els.horas, pad(horas));
    setUnit(els.minutos, pad(minutos));
    setUnit(els.segundos, pad(segundos));
  };

  update();
  if (targetMs - Date.now() > 0) {
    timerId = setInterval(update, 1000);
  }
}
