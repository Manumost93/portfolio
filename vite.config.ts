import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // La CSP (vercel.json) no admite fuentes incrustadas como data:
    assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
  },
})
