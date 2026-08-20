/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// El repo se publicará como project page en GitHub Pages
// (itsjulius29.github.io/subtrack/), por eso `base` coincide con el
// nombre del repo. Si el repo se llama distinto, ajusta esto.
export default defineConfig({
  base: '/subtrack/',
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    exclude: ['**/node_modules/**', '**/e2e/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      exclude: ['e2e/**', 'src/main.tsx', 'src/test/**'],
    },
  },
})
