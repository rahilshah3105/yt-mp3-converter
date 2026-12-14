import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 5211,
    strictPort: true,
    proxy: {
      '/api': 'http://localhost:5051'
    }
  }
});
