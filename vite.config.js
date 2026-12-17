import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // No VITE_ prefix: this key stays on the local server and out of the browser code.
  const { TMDB_API_KEY = '' } = loadEnv(mode, import.meta.dirname, 'TMDB')

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target: 'https://api.themoviedb.org/3',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
          headers: { Authorization: `Bearer ${TMDB_API_KEY}` },
        },
      },
    },
  }
})