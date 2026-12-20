import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

// Builds straight into the site root: /, /about/, /portal/, /crm/, /pay/, /pay/thanks/ plus assets/home/*.
// `npm run build` then renders the front page into index.html (scripts/prerender.mjs).
// emptyOutDir stays off so nothing else in the repo (client mockups, crm/data.json) is touched.
export default defineConfig({
  plugins: [react(), tailwindcss()],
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
      },
    },
  },
});
