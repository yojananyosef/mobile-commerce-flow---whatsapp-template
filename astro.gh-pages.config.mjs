import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Build estatico para GitHub Pages (sin adapter de servidor).
// El deploy de produccion sigue siendo Vercel con astro.config.mjs (output: 'server').
// En GitHub Pages la UI, el carrito y el flujo de WhatsApp funcionan igual;
// los endpoints /api/payment/* de Flow (server) solo existen en Vercel.
export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static',
  base: '/mobile-commerce-flow---whatsapp-template/',
  security: {
    checkOrigin: false,
  },
});
