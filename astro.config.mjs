import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tautdb.vercel.app',
  trailingSlash: 'ignore',
  i18n: { locales: ['id', 'en'], defaultLocale: 'id', routing: { prefixDefaultLocale: false } },
});
