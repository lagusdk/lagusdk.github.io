import { defineConfig } from 'vite';
export default defineConfig({ root: 'app', publicDir: false, build: { outDir: '..', emptyOutDir: false, rollupOptions: { output: { entryFileNames: 'assets/app.js', chunkFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]' } } } });
