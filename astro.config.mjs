// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set this to the real domain before launch (used for canonical URLs).
  site: 'https://10hands.in',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
