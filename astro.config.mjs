// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import react from '@astrojs/react';

export default defineConfig({
  site: 'https://www.alliance-digitale.fr',
  output: 'static',
  trailingSlash: 'always',
  // Astro 7 passe à 'jsx' par défaut (retire les blancs entre balises) : on garde le rendu d'Astro 6.
  compressHTML: true,
  integrations: [
    sitemap({
      // Exclut les pages document fines (noindex) du silo sécurité IA — garde les 21 hubs secteur.
      filter: (page) => {
        const path = new URL(page).pathname;
        return !/\/securite-ia\/secteur\/[^/]+\/[^/]+\/?$/.test(path) && !/^\/sites-web-artisans\/?$/.test(path);
      },
      serialize: (item) => ({ ...item, lastmod: new Date().toISOString() }),
    }),
    react(),
  ],
});