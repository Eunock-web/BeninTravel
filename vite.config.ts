import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { pagesStatiques } from './vite.pages'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    pagesStatiques(),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './src/tests/preparation.ts',
  },
})
