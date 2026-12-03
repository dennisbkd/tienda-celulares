// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Cambia esta URL cuando tengas el dominio propio (se usa para canonical y sitemap).
  site: 'https://tienda-celulares-delta.vercel.app',

  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
  },
});
