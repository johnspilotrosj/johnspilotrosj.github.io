import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

// Builds straight into the site root: /, /about/, /portal/, /crm/, /pay/, /pay/thanks/ plus assets/home/*.
// `npm run build` then renders the front page into index.html (scripts/prerender.mjs).
// emptyOutDir stays off so nothing else in the repo (client mockups, crm/data.json) is touched.
// Every page draws its headings in Archivo, but the browser only learns the font file's name from the
// stylesheet, then fetches it: a second round trip before any heading shows in the right face.
// Preloading the Latin file from the page's own <head> starts that download immediately.
const preloadHeadingFont = {
  name: 'preload-heading-font',
  transformIndexHtml: {
    order: 'post' as const,
    handler(html: string, ctx: { bundle?: Record<string, unknown> }) {
      const file = Object.keys(ctx.bundle ?? {}).find((f) => /archivo-latin-standard-normal-.*\.woff2$/.test(f));
      if (!file) return html;
      return html.replace('</head>', `  <link rel="preload" as="font" type="font/woff2" crossorigin href="/${file}">\n</head>`);
    },
  },
};

/* Visit counter (John, 2026-12-20): GoatCounter, no cookies, dashboard private to John. On every public
   page; never on the sealed owner CRM. Concept pages get it from assets/mockup/contact.js. If this ever
   changes, change the Privacy page in the same commit. */
const COUNTER = '<script data-goatcounter="https://johnspilo.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>';
const visitCounter = {
  name: 'visit-counter',
  transformIndexHtml: {
    order: 'post' as const,
    handler(html: string, ctx: { path?: string }) {
      if ((ctx.path ?? '').includes('/crm/')) return html;
      return html.replace('</head>', `  ${COUNTER}\n</head>`);
    },
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadHeadingFont, visitCounter],
  base: '/',
  // Footer year: the same value in the build-time render and in the browser's first draw.
  define: { __BUILD_YEAR__: new Date().getFullYear() },
  build: {
    outDir: '../../',
    emptyOutDir: false,
    assetsDir: 'assets/home',
    sourcemap: false,
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        portal: resolve(__dirname, 'portal/index.html'),
        crm: resolve(__dirname, 'crm/index.html'),
        pay: resolve(__dirname, 'pay/index.html'),
        thanks: resolve(__dirname, 'pay/thanks/index.html'),
        about: resolve(__dirname, 'about/index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
        terms: resolve(__dirname, 'terms/index.html'),
      },
    },
  },
});
