import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  server: {
    port: 5173,
    open: true,
    watch: {
      // Abaikan file zip & folder build agar tidak terjadi EBUSY saat file sedang ditulis
      ignored: ['**/dist/**', '**/dist.zip', '**/*.zip', '**/.vercel/**'],
    },
  },
})
