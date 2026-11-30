// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio público (SITE_URL en Vercel lo puede pisar).
const site = process.env.SITE_URL ?? 'https://www.viogua.com';

export default defineConfig({
  site,
  trailingSlash: 'always',
  server: { port: 5184 },
  integrations: [
    sitemap({
      filter: pagina => !pagina.includes('/estilo/') && !pagina.includes('/estudio/'),
      changefreq: 'monthly',
    }),
  ],
  build: { inlineStylesheets: 'always' }, // el CSS es chico: inline evita pedidos que bloquean el render
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
});
