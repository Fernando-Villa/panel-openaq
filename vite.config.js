import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Carga las variables de entorno (.env) del proyecto, incluida OPENAQ_API_KEY
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        // Todas las peticiones a /api/openaq/* se redirigen a la API real de OpenAQ.
        // La API Key se agrega aquí, en el proxy del servidor de desarrollo,
        // para no exponerla en el código del cliente (navegador).
        '/api/openaq': {
          target: 'https://api.openaq.org',
          changeOrigin: true,
          secure: true,
          rewrite: (path) => path.replace(/^\/api\/openaq/, '/v3'),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              proxyReq.setHeader('X-API-Key', env.OPENAQ_API_KEY || '')
            })
          },
        },
      },
    },
  }
})
