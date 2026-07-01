import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this as a project site under /restaurant-demo/;
  // Vercel serves it at the domain root, so only prefix the base there.
  base: process.env.VERCEL ? '/' : '/restaurant-demo/',
})
