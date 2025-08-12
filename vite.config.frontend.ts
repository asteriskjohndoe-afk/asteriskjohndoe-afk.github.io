import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// Configuration Vite pour frontend uniquement (GitHub Pages)
export default defineConfig({
  plugins: [react()],
  root: 'client',
  base: './', // Important pour GitHub Pages
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'client/src'),
      '@shared': resolve(__dirname, 'shared'),
      '@assets': resolve(__dirname, 'attached_assets'),
    },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
});