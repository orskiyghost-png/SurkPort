import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site: https://orskiyghost-png.github.io/SurkPort/
export default defineConfig({
  base: '/SurkPort/',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
  },
});
