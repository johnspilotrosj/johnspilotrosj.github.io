import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

// Builds straight into the site root: /, /portal/, /crm/, /pay/, /pay/thanks/ plus assets/home/*.
// emptyOutDir stays off so nothing else in the repo (client mockups, crm/data.json) is touched.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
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
      },
    },
  },
});
