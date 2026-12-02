import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { cwd } from 'node:process';
import { defineConfig } from 'vite';

const PUBLIC_BRAND_FILES = [
  'favicon.ico',
  'favicon-48x48.png',
  'favicon-192x192.png',
  'favicon-512x512.png',
  'apple-touch-icon.png',
  'logo.png',
  'og-image.jpg',
  'site.webmanifest',
];

function copyBrandAssets() {
  return {
    name: 'copy-brand-assets',
    apply: 'build',
    closeBundle() {
      const srcDir = resolve(cwd(), 'public');
      const outDir = resolve(cwd(), 'dist');
      for (const file of PUBLIC_BRAND_FILES) {
        const from = resolve(srcDir, file);
        if (existsSync(from)) {
          copyFileSync(from, resolve(outDir, file));
        }
      }
    },
  };
}

export default defineConfig(({ command }) => ({
  base: './',
  publicDir: command === 'serve' ? 'public' : false,
  plugins: [copyBrandAssets()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': 'http://127.0.0.1:8787',
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
}));
