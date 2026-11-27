import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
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
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
