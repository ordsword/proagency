import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        course: resolve(import.meta.dirname, 'course/index.html'),
        services: resolve(import.meta.dirname, 'services/index.html'),
      },
    },
  },
});
