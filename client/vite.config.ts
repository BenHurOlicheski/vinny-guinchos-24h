import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: mode === 'github' ? '/vinny-guinchos-24h/' : '/',
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  }
}));
