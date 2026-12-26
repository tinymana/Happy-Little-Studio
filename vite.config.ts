import { defineConfig } from 'vite';
import { resolve } from 'node:path';
// Relative base: the same build works at tinymana.github.io/Happy-Little-Studio/ and on a custom domain.
export default defineConfig({
  base: './',
  build: {
    target: 'es2022', chunkSizeWarningLimit: 900,
    rollupOptions: { input: { site: resolve(import.meta.dirname, 'index.html'), play: resolve(import.meta.dirname, 'play/index.html') } },
  },
  test: { include: ['tests/unit/**/*.test.ts'] },
} as never);
