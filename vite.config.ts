import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  // SvelteKit 3 takes its configuration here instead of svelte.config.js.
  plugins: [
    sveltekit({
      adapter: adapter(),
      files: {
        routes: 'src/routes',
        appTemplate: 'src/_app.html',
      },
    }),
  ],
  resolve: {
    alias: {
      's-offline': resolve(import.meta.dirname, 'src/lib/index.ts'),
    },
  },
  server: {
    fs: {
      // Allow serving files from one level up to the project root
      allow: ['..'],
    },
  },
});
