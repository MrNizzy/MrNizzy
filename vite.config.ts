import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Keep the Angular deployment output path so existing Netlify and
  // Cloudflare Pages projects publish the new bundle without config drift.
  build: {
    outDir: 'dist/mrnizzy/browser',
  },
});
