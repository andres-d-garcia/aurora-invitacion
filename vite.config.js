import { defineConfig } from 'vite';

// base: './' genera rutas relativas, así el mismo build funciona
// en Netlify (raíz del dominio) y en GitHub Pages (/nombre-del-repo/).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
