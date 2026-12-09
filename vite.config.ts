import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'
export default defineConfig({
  plugins: [react()],
  // The static assets folder is named "Public" (capital P); Linux build hosts are case-sensitive.
  publicDir: 'Public',
  server: {
    port: 5173,
    host: true
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  }
});