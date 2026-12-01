import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the built site works under any path (e.g. GitHub Pages
  // project subpath) as well as at a domain root.
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
});
