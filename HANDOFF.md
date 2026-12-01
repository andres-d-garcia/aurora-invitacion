# Entrega · Invitación "Murder Mystery · A bordo del Aurora"

Página web de invitación para el cumpleaños de **Ana**, el **13 de diciembre**, a las **6:00 PM**.
Es una fiesta Murder Mystery a bordo de un yate ficticio, el *Aurora*. Los invitados la abrirán
sobre todo desde **WhatsApp en el celular**.

Este documento es para la persona que va a **publicar la invitación en GitHub Pages**.

---

## ⚠️ Lee esto antes de publicar

**Los secretos de los personajes no están protegidos de verdad.**

Cada personaje tiene un expediente con una parte confidencial (secreto, motivo y coartada)
que se desbloquea con una clave. Pero esa comprobación ocurre en el navegador:

1. **En la página publicada**, cualquiera que abra las herramientas de desarrollador del
   navegador puede leer los 18 secretos y las 18 claves sin adivinar nada.
2. **En GitHub**, si el repositorio es **público** (necesario para GitHub Pages en una cuenta
   gratuita), el archivo `src/data/personajes.json` muestra todos los secretos y claves en texto
   plano a cualquiera que visite el repositorio.

**Tú también vas a ver todos los secretos** al abrir ese archivo. Si vas a jugar en la fiesta,
ten en cuenta que leerlo te arruina el juego.

Opciones, de más a menos segura. **La decisión es de Ana:**

| Opción | Qué se ve públicamente |
|---|---|
| **A.** Cifrar los secretos antes de subir. Cada expediente se guarda cifrado con su clave y en el repo solo se sube el texto cifrado (requiere un pequeño script, aún no hecho) | Nada legible |
| **B.** Publicar en **Netlify arrastrando la carpeta `dist/`** (sin repositorio) | Los secretos siguen en el código de la página, pero no hay repo público |
| **C.** Repositorio **privado** + GitHub Pages (requiere GitHub Pro o una organización de pago) | Igual que B |
| **D.** Publicar tal cual en un repo público | Todo visible para quien sepa mirar |

---

## Requisitos

- **Node.js 22** (sirve también la 20 o una más nueva) y npm
- Una cuenta de GitHub
- Git

## Probar en tu computadora

```bash
npm install
```
```bash
npm run dev
```

Abre la dirección que aparece (normalmente `http://localhost:5173`). Con `npm run build` se
genera la versión final en `dist/`, y con `npm run preview` puedes verla.

---

## Publicar en GitHub Pages (paso a paso)

El proyecto ya trae el flujo de despliegue automático en `.github/workflows/deploy.yml`.
Cada `push` a la rama `main` compila y publica la página sola.

**1. Crea un repositorio vacío en GitHub**, por ejemplo `aurora-invitacion`. No marques
"Add a README" ni nada más. Repasa la advertencia de arriba antes de elegir entre público y privado.

**2. Sube el proyecto** desde la carpeta descomprimida:

```bash
git init
```
```bash
git add .
```
```bash
git commit -m "Invitación Aurora"
```
```bash
git branch -M main
```
```bash
git remote add origin https://github.com/TU-USUARIO/aurora-invitacion.git
```
```bash
git push -u origin main
```

**3. Activa Pages:** en el repositorio ve a **Settings → Pages → Build and deployment → Source**
y elige **GitHub Actions**.

**4. Espera el despliegue:** en la pestaña **Actions** aparece "Deploy to GitHub Pages". Si el
primer intento falló porque Pages aún no estaba activado, vuelve a lanzarlo con **Re-run all jobs**.
Tarda uno o dos minutos.

**5. La invitación queda en:**

```
https://TU-USUARIO.github.io/aurora-invitacion/
```

No hace falta configurar nada más: el proyecto usa rutas relativas (`base: './'` en
`vite.config.js`) y enlaces con `#`, así que funciona dentro de la subcarpeta del repo. Lo
probamos simulando esa subcarpeta: cargan las 18 fotos y los enlaces directos a cada expediente.

### Para actualizar después

Edita, haz commit y `push` a `main`. Se vuelve a publicar automáticamente.

### Alternativa: Netlify

El proyecto también trae `netlify.toml`. Se puede conectar el repo en Netlify o, sin repo,
arrastrar la carpeta `dist/` (generada con `npm run build`) a https://app.netlify.com/drop.

---

## Checklist después de publicar

- [ ] Abrir el link **en un celular**: el sobre se abre al deslizar y sale el boarding pass centrado.
- [ ] Botón **"Ver en Google Maps"** → lleva a la ubicación de Maracaibo.
- [ ] Botón **"Inspiración en Pinterest"** → lleva al tablero del dresscode.
- [ ] Las **18 fotos** se ven en la galería (10 huéspedes y 8 del staff).
- [ ] Abrir un expediente y probar su clave (por ejemplo, la tuya si eres jugador).
- [ ] Mandar el link por WhatsApp a alguien de confianza y ver cómo se ve la vista previa.

**Links directos por personaje** (útiles para mandarle a cada jugador el suyo):
`https://TU-USUARIO.github.io/aurora-invitacion/#/expediente/<id>`. Por ejemplo,
`#/expediente/andres-valmont`. Los `id` están en `src/data/personajes.json`.

---

## Dónde se edita cada cosa

**Todo el contenido está en dos archivos JSON; no hace falta tocar código.**

| Quiero cambiar… | Archivo | Dónde |
|---|---|---|
| Textos de la carta, trama, fecha, hora | `src/data/evento.json` | `invitacion` |
| Dirección, link de Maps | `src/data/evento.json` | `invitacion.detalles.lugar` |
| Dresscode, link de Pinterest | `src/data/evento.json` | `invitacion.detalles.dresscode` |
| Botón de confirmar asistencia | `src/data/evento.json` | `invitacion.rsvp.url` (vacío = sin botón) |
| Textos del boarding pass | `src/data/evento.json` | `boardingPass` |
| Personajes, secretos, claves | `src/data/personajes.json` | un bloque por personaje |
| Fotos de personajes | `public/personajes/<id>.webp` | y el campo `"foto"` del personaje |
| Colores, tipografías, espacios | `src/styles/tokens.css` | variables CSS |

Notas sobre `personajes.json`:
- `"grupo"` es `"huesped"` o `"staff"` y decide en qué galería aparece.
- Las claves no distinguen mayúsculas, acentos ni espacios.
- `"etiqueta"` (opcional) muestra una marca pequeña, por ejemplo `"Por confirmar"`.
- El orden del archivo es el orden de la galería.

Después de editar un JSON, comprueba que sigue siendo válido (comillas y comas). Si `npm run build`
falla, casi siempre es eso.

---

## Estructura del proyecto

```
aurora/
├── HANDOFF.md               ← este documento
├── CLAUDE.md                ← contexto técnico detallado (escrito para sesiones con Claude)
├── index.html               ← HTML base, fuentes de Google, etiquetas para la vista previa
├── package.json             ← dependencias: vite (build) y gsap (animaciones)
├── vite.config.js           ← base './' → funciona en GitHub Pages y Netlify
├── netlify.toml             ← despliegue en Netlify
├── .github/workflows/deploy.yml  ← despliegue automático a GitHub Pages
├── public/
│   ├── favicon.svg
│   └── personajes/          ← 18 retratos .webp (nombre = id del personaje)
└── src/
    ├── main.js              ← arranque: pinta las secciones y activa las animaciones
    ├── data/                ← ★ todo el contenido editable
    │   ├── evento.json
    │   └── personajes.json
    ├── sections/            ← portada, boarding pass, invitación, galería, expediente
    ├── animations/          ← apertura del sobre (GSAP ScrollTrigger) y apariciones
    ├── lib/                 ← utilidades e ilustraciones SVG (sello, barco, código de barras)
    └── styles/              ← tokens.css (diseño), base, ornamentos y un CSS por sección
```

**Stack:** Vite + JavaScript sin frameworks + CSS + GSAP/ScrollTrigger. Sitio 100 % estático,
sin backend ni base de datos.

**Accesibilidad:** si el celular tiene activado "reducir movimiento", no hay animación del sobre
y se muestra directamente el boarding pass.

---

## Pendientes conocidos

1. **Seguridad de los secretos**: ver la advertencia del principio. Es lo más importante.
2. **Imagen de vista previa para WhatsApp**: `index.html` apunta a `og-image.jpg`, que **no existe
   todavía**. Hay que crear `public/og-image.jpg` (1200 × 630 px) y cambiar `og:image` por la
   **URL absoluta** final, por ejemplo
   `https://TU-USUARIO.github.io/aurora-invitacion/og-image.jpg`. Si no, WhatsApp muestra el link
   sin imagen.
3. **Nombre del lugar**: la tarjeta de ubicación muestra la dirección ("35 Avenida 13" /
   "Maracaibo 4002, Zulia, Venezuela"). Si el lugar tiene nombre, va en
   `invitacion.detalles.lugar.nombre`.
4. **Estilo del boarding pass**: es vintage Art Déco años 20, mientras que el dresscode es
   actual ("yacht chic", White Lotus / Below Deck). Ana puede querer pasarlo a un estilo moderno.

## Contacto

Cualquier duda sobre contenido, textos o personajes: **Ana**.
