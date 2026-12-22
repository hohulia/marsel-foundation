// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Налаштування Astro: статичний сайт + Tailwind CSS v4 через плагін Vite.
export default defineConfig({
  site: 'https://example.org', // демо-адреса; замінити під час публікації
  vite: {
    plugins: [tailwindcss()],
  },
});
