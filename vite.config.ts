// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Vite defaults to 5173; keep that.
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3003', // backend server.js
        changeOrigin: true
        // no rewrite needed because backend already serves at /api/*
      }
    }
  }
});

