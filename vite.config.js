import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Dev only: mirror Vercel cleanUrls so /terms-conditions serves public/terms-conditions.html
const STATIC_PAGES = ['/about-us', '/privacy-policy', '/terms-conditions']
const cleanUrlsDev = {
  name: 'clean-urls-dev',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const path = (req.url || '').split('?')[0].replace(/\/$/, '')
      if (STATIC_PAGES.includes(path)) req.url = `${path}.html`
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cleanUrlsDev],
  build: {
    emptyOutDir: true,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react'
          }
          if (id.includes('node_modules/three')) {
            return 'vendor-three'
          }
          if (id.includes('node_modules/gsap')) {
            return 'vendor-gsap'
          }
        }
      }
    }
  }
})

