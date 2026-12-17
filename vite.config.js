
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],

  build: {
    copyPublicDir: !isSsrBuild,

    // Mantiene una hoja CSS unificada para evitar solicitudes adicionales.
    cssCodeSplit: false,

    // Minificación de CSS y JavaScript.
    cssMinify: true,
    minify: 'esbuild',
  },
}));
