import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  // Keep root-relative paths in local dev and project base in production builds.
  base: command === 'build' ? '/medicinas/' : '/',
}));
