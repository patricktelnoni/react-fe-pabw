import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Frontend disajikan di https://backtest-platform.cloud/react-fe/
  base: '/react-fe/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    // Samakan dengan nginx production: /express/posts -> http://localhost:3000/posts
    // Proxy ini juga menghindari masalah CORS saat development.
    proxy: {
      '/express': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/express/, ''),
      },
    },
  },
})
