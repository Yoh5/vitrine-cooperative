import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cooperative-demo.netlify.app',
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    locales: ['fr', 'ar', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: true },
  },
});
