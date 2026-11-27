import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vitest/config';
import { scanAvailableReleaseApks } from './scripts/released-apps.mjs';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __AVAILABLE_RELEASE_APKS__: JSON.stringify(scanAvailableReleaseApks(__dirname)),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
});
