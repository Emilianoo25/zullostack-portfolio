import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://zullostack.vercel.app',
  integrations: [sitemap()],
  // Las direcciones de la versión anterior siguen funcionando.
  redirects: {
    '/sobre-mi': '/perfil',
    '/contacto': '/#contacto',
    '/casos': '/#trabajos',
    '/casos/mateo-sanitarios': '/#trabajos',
  },
});
