import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The page is served at https://www.mnfst.in/ugc-brands/
// If you deploy it somewhere else, change BASE (or run: BASE=/ npm run build).
const BASE = process.env.BASE || '/ugc-brands/'

export default defineConfig({
  base: BASE,
  plugins: [react()],
  server: { open: BASE },
})
