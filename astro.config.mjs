import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { rename, rmdir } from 'node:fs/promises';

// Cloudflare's `not_found_handling: "404-page"` serves the nearest `404.html` up the path,
// so the Chinese 404 must be emitted as `zh/404.html`, not `zh/404/index.html`.
const flatZh404 = {
  name: 'flat-zh-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const from = new URL('zh/404/index.html', dir);
      await rename(from, new URL('zh/404.html', dir));
      await rmdir(new URL('zh/404/', dir));
    },
  },
};

export default defineConfig({
  site: 'https://petrecon.me',
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page),
      // Emits hreflang alternates for every /x ↔ /zh/x pair.
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', zh: 'zh-CN' },
      },
    }),
    flatZh404,
  ],
});
