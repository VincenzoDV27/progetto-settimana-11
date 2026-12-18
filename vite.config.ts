import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // permette di aprire il sito dal link creato nella scheda Ports di VS Code
  server: {
    host: '127.0.0.1',
    allowedHosts: ['.devtunnels.ms'],
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    restoreMocks: true,
  },
})
