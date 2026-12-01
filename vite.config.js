import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base برای انتشار روی GitHub Pages: https://<user>.github.io/zoology-lab/
export default defineConfig({
  base: '/zoology-lab/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
