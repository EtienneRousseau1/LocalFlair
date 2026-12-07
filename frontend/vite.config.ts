import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Keep the existing REACT_APP_* variable names so .env files and hosting config keep working.
  envPrefix: 'REACT_APP_',
  server: { port: 3000 },
  preview: { port: 3000 },
  build: { outDir: 'build' },
});
