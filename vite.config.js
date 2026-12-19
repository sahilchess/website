import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prerender from './scripts/prerender.js'

export default defineConfig({
  plugins: [react(), prerender()],
  base: '/',
  build: {
    outDir: 'dist',
  },
})
