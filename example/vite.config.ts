import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { resolve } from 'node:path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [svelte()],
  // Consume the component straight from source so the demo always reflects
  // this checkout instead of the last published release.
  resolve: {
    alias: {
      's-offline': resolve(import.meta.dirname, '../src/lib/index.ts'),
    },
  },
});
