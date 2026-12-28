import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://borjannn.github.io',
  trailingSlash: 'always',
  // Phones from about 2020 on: without this they would ignore the nested rules in global.css.
  vite: { build: { cssTarget: ['chrome87', 'safari14', 'firefox80'] } },
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', mk: 'mk' } } })],
});
