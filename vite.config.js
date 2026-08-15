import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        privacy: resolve(process.cwd(), 'privacy/index.html'),
        personalData: resolve(process.cwd(), 'personal-data/index.html'),
        consent: resolve(process.cwd(), 'consent/index.html'),
      },
    },
  },
});
