import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    // This tells Vite to build a library
    lib: {
      // The entry point for our library
      entry: resolve(__dirname, 'src/shaders.ts'),
      // The name for the library
      name: 'ShaderLib',
      // The output filename
      fileName: 'shaders',
      // We only need the modern ES Module format
      formats: ['es'],
    },
  },
});
