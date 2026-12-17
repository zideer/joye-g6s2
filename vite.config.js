import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-g6s2/
export default defineConfig({
  base: '/joye-g6s2/',
  server: {
    port: 5184,
    open: false
  },
  preview: {
    port: 4184
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
