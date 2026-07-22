import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `base` is env-driven so the same codebase deploys to:
//   - a custom domain / local dev  → VITE_BASE unset → '/'
//   - a GitHub Pages project page   → VITE_BASE=/dental-marketing-agency/
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    target: 'es2019',
  },
})
