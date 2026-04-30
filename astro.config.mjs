// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://belowzero-pitch.plunger.dev',
  integrations: [
    react(),
    mdx(),
    sitemap(),
  ],
  vite: {
    resolve: {
      alias: {
        '@domain': '/src/domain',
        '@application': '/src/application',
        '@infrastructure': '/src/infrastructure',
        '@components': '/src/components',
        '@layouts': '/src/layouts',
        '@design': '/src/design-system',
        '@content': '/src/content',
      },
    },
  },
});
