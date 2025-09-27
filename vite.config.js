 import { defineConfig } from 'vite'
import glsl from 'vite-plugin-glsl';
export default defineConfig({
  root: '.', // project root (default)
  publicDir: 'public',
  server: {
    port: 3000,
    open: true,
  },
})
plugin:[glsl()]