// <reference types="vitest/config" />
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: false, // evita conflito de tipos com o Jest
    setupFiles: ['./vitest.setup.ts'],
  },
})