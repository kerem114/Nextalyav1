import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  publicDir: 'assets',
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/php': {
        target: 'http://localhost',
        changeOrigin: true,
        configure: (proxy, options) => {
          // PHP proxy configuration if needed
        }
      }
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: 'index.html',
        explore: 'explore.html',
        collections: 'collections.html',
        saved: 'saved.html',
        profile: 'profile.html'
      }
    }
  }
})