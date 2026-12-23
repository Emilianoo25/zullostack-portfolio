import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { url } from './src/data/sitio.ts';

export default defineConfig({
  site: url,
  integrations: [sitemap()],
  // Las direcciones de la versión anterior siguen funcionando.
  redirects: {
    '/sobre-mi': '/perfil',
    '/contacto': '/#contacto',
    '/casos': '/#casos',
    '/casos/mateo-sanitarios': '/trabajos',
  },
});
