// @ts-check
import { defineConfig } from 'astro/config';
import { existsSync } from 'node:fs';

// While public/CNAME does not exist the site is served from
// https://harithnabilf.github.io/portfolio/. Add public/CNAME (containing
// harithnabil.me) once the domain's DNS points at GitHub, and every link
// switches to the custom domain on the next build.
const customDomain = existsSync(new URL('./public/CNAME', import.meta.url));

export default defineConfig({
  site: customDomain ? 'https://harithnabil.me' : 'https://harithnabilf.github.io',
  base: customDomain ? '/' : '/portfolio',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: 'auto',
  },
});
