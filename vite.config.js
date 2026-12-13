import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const pages = [
  'index.html',
  'home.html',
  'products.html',
  'Contact.html',
  'form.html',
  'portfolio.html',
  'frist-project.html',
];

export default defineConfig({
  server: {
    proxy: {
      '/api': process.env.API_PROXY_TARGET || 'http://127.0.0.1:3000',
    },
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page.replace(/\.html$/i, ''), resolve(import.meta.dirname, page)]),
      ),
    },
  },
});
