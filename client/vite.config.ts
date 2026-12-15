import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src'),
      '@/api': resolve(import.meta.dirname, './src/api'),
      '@/components': resolve(import.meta.dirname, './src/components'),
      '@/pages': resolve(import.meta.dirname, './src/pages'),
      '@/store': resolve(import.meta.dirname, './src/store'),
      '@/types': resolve(import.meta.dirname, './src/types'),
      '@/hooks': resolve(import.meta.dirname, './src/hooks'),
      '@/styles': resolve(import.meta.dirname, './src/styles'),
    },
  },
})
