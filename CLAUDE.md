# Aurora · Invitación Murder Mystery

Página web de invitación para el cumpleaños de **Ana** (anfitriona): una fiesta
Murder Mystery a bordo de un crucero ficticio llamado **"Aurora"**, el **13 de diciembre**.
Los invitados la abrirán sobre todo desde **WhatsApp en el celular**.

Idioma del contenido y de la UI: **español**.

## Stack y restricciones

- Sitio **100% estático**, sin backend.
- **Vite** + **JavaScript vanilla** (sin React ni otros frameworks) + **CSS plano** (sin Tailwind/Sass).
- **GSAP + ScrollTrigger** para las animaciones de scroll.
- Despliegue en **Netlify** (`netlify.toml`) o **GitHub Pages** (`.github/workflows/deploy.yml`).
  `vite.config.js` usa `base: './'` para que el mismo build funcione en ambos.
- Navegación interna por **hash** (`#/expediente/<id>`) → no necesita reglas de redirección.
- **Mobile-first**; en desktop debe verse elegante (contenedores con ancho máximo).

Comandos: `npm run dev` · `npm run build` · `npm run preview`.

## Regla principal: contenido separado de la lógica

Todo texto, personaje o enlace editable vive en `src/data/*.json`. Ana debe poder
cambiar contenido **sin tocar JS**. Nunca escribir textos de la invitación en los
módulos de `src/sections/`; si hace falta un texto nuevo, añadir la clave al JSON.

- `src/data/evento.json` — portada, boarding pass, invitación (trama, fecha, hora,
  lugar + Google Maps, dresscode + Pinterest, RSVP), textos de la galería y del expediente.
- `src/data/personajes.json` — lista de personajes: `id`, `nombre`, `grupo`
  (`"huesped"` | `"staff"`), `rol`, `camarote`, `foto` (opcional, ruta en `public/`),
  `lema`, `publico`, `etiqueta` (opcional, ej. "Por confirmar"),
  `privado { clave, secreto, motivo, coartada, objetivos[] }` (se muestran solo los que existan;
  los títulos de cada apartado están en `evento.json → expediente`).
- Personajes reales: 10 huéspedes (todos con retrato en `public/personajes/<id>.webp`) y
  8 de staff (Angélica, Marcelo, Ivanna, Villa, Gabriela, Vanessa, Jonner, Yoi), también con retrato.
  Las 18 claves son únicas.

Todo lo que viene de los datos se inserta con `esc()` (`src/lib/dom.js`).

## Secciones (en orden)

1. **Portada** — sobre cerrado con sello de lacre, "MURDER MYSTERY · A bordo del Aurora",
   indicación "Desliza para abrir la carta". → `sections/hero.js`
2. **Apertura con scroll** — la portada se fija (pin) y el scroll abre el sobre y saca
   el boarding pass. → `animations/envelope.js` + `sections/boarding-pass.js`
3. **Invitación** — info, trama, fecha, hora, ubicación, dresscode. → `sections/invitation.js`
4. **Personajes** — galería separada en Huéspedes y Staff. → `sections/characters.js`
5. **Expediente** — overlay por personaje: info pública + sección privada con clave.
   → `sections/dossier.js`

### Animación del sobre (`animations/envelope.js`)

- Sección pineada (`end: '+=280%'`, `scrub`). Orden: indicación → sello se presiona y se
  parte → solapa `rotationX: 180` (dos caras, se ve el forro) → pass sube y sale →
  sobre cae → pass baja al centro.
- **Solo transform y opacity.** Los únicos cambios no animados son dos `set` de `zIndex`.
- El pass tiene en CSS su **tamaño final** y arranca reducido con `scale()`; termina en
  `scale(1)` → texto nítido. Las posiciones son funciones (`invalidateOnRefresh`).
- El centrado del pass y del sello se hace con `xPercent/yPercent: -50` de GSAP. **No** usar
  la propiedad CSS `translate` en elementos que anima GSAP: la absorbe en su transform y
  pierde el -50% vertical (con `.js-motion` se anula la de CSS).
- Capas del sobre: back (forro) z1 → pass z2 → front (bolsillo en V) z3 → flap z4 → sello z5.

Con `prefers-reduced-motion` no hay pin ni animaciones: se añade `.no-motion` a `<html>`
y se muestra directamente el boarding pass bajo el título.

## Diseño

Estética: lujo elegante y misterioso. Las variables están en `src/styles/tokens.css`;
usar siempre los **roles semánticos** (`--color-bg`, `--color-accent`, `--color-paper`…)
en lugar de valores sueltos.

- Paleta: azul marino profundo `--navy-800 #0f1a2e`, crema/papel envejecido
  (`--cream-*`), dorado suave `--gold-400 #c9a961`, rojo lacre `--wax-500 #8b1e1e`
  (solo para el sello y acentos puntuales).
- Tipografía: **Cormorant Garamond** (títulos, `--font-display`) y **EB Garamond**
  (texto, `--font-body`), cargadas desde Google Fonts en `index.html`.
- Ornamentos reutilizables (`src/styles/ornaments.css` y `src/lib/dom.js`):
  `.paper` (textura de papel), `.gold-frame` (doble filete dorado), `.divider` +
  `compass()` (estrella/compás dorada).
- Ilustraciones SVG inline en `src/lib/illustrations.js` (nada de imágenes raster):
  sello de lacre con estrella dorada (símbolo `#wax-seal`, partido en dos mitades),
  transatlántico Art Déco, código de barras decorativo determinista, esquinas Art Déco.
- Boarding pass: estilo **vintage Art Déco años 20**. Sus medidas usan unidades `cqi`
  (relativas al ancho del pass) para escalar en bloque y mantenerse legible.
- Espaciado en escala `--space-1…9`; tipografía fluida `--text-xs…3xl` con `clamp()`.
- Objetivos táctiles ≥ 48px; inputs con `font-size ≥ 16px` (evita zoom en iOS).

## Sección privada (importante)

El apartado confidencial de cada personaje (`privadoCifrado`) está cifrado con
**AES-256-GCM** y clave derivada vía **PBKDF2-SHA256** (250 000 iteraciones, salt e IV
aleatorios y AAD ligado al `id` del personaje) mediante Web Crypto API (`src/lib/crypto.js`).
Ni `src/data/personajes.json` ni el bundle compilado contienen claves ni secretos en texto plano.
Para modificar secretos o claves, edita `src/data/personajes.local.json` (ignorado por Git) y
ejecuta `npm run encrypt`. `npm run build` ejecuta automáticamente `npm run verify:secrets`
para impedir compilar con secretos sin cifrar.

## Pendientes / ideas

- Imagen `public/og-image.jpg` (1200×630) para la vista previa en WhatsApp; `og:image`
  debe ser una **URL absoluta** al dominio final una vez desplegado.
- Fotos de personajes en `public/personajes/`.
- Datos reales ya puestos: dirección (35 Avenida 13, Maracaibo, Zulia), Maps, Pinterest.
  Falta: nombre del lugar (si tiene) y enlace RSVP.
- Dresscode: **época actual**, "yacht chic" inspirado en The White Lotus y Below Deck
  (no años 20/30). Valorar si el boarding pass Art Déco debe pasar a estilo moderno.
- Ideas para el sobre: destello dorado al romper el sello, sonido opcional, versión "lujo moderno con QR" del pass.
