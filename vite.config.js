import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Using './' allows seamless deployment on both GitHub User Pages
// (https://username.github.io/) and Project Pages (https://username.github.io/repo-name/)
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
