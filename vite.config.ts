import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset paths work on both a local preview and a GitHub Pages
// project site (https://USERNAME.github.io/REPOSITORY/).
export default defineConfig({
  plugins: [react()],
  base: './',
});
