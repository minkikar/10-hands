import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The 3D scene is lazy-loaded (see Hero.jsx), so three.js ships in its own chunk.
export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: 900 },
});
