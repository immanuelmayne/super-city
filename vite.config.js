import { defineConfig } from 'vite';

// base './' makes the build work both on GitHub Pages (/super-city/) and inside the
// Android and iOS apps (Capacitor serves the files from the app itself).
export default defineConfig({
  base: './',
  build: { outDir: 'dist', chunkSizeWarningLimit: 1000 },
});
