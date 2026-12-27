import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

/* Parallax Web Design prototype (/together/, /together/pricing/, /together/about/). Built on its own so it
   never touches the other pages: rm -rf ../../together/assets && npx vite build -c vite.parallax.config.ts */
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: '../../', emptyOutDir: false, assetsDir: 'together/assets', sourcemap: false, chunkSizeWarningLimit: 1500,
    rollupOptions: { input: {
      parallax: resolve(__dirname, 'together/index.html'),
      pricing: resolve(__dirname, 'together/pricing/index.html'),
      about: resolve(__dirname, 'together/about/index.html'),
    } },
  },
});
