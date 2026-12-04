import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  return {
    plugins: [react()],
    server: {
      // Forward API calls to the Spring Boot backend (backend/), so no CORS setup is needed.
      proxy: {
        '/api': {
          target: env.CBS_BACKEND_URL || 'http://localhost:8080',
          changeOrigin: true,
          // Proxied calls are same-origin for the browser; drop Origin so the backend's
          // CORS check (meant for direct calls) does not depend on the dev server's port.
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => proxyReq.removeHeader('origin'))
          },
        },
      },
    },
  }
})
