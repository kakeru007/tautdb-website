import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kakeru007.github.io',
  base: '/tautdb-website',
  trailingSlash: 'ignore',
  i18n: { locales: ['id', 'en'], defaultLocale: 'id', routing: { prefixDefaultLocale: false } },
});
