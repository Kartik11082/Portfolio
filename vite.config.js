import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves project repos under /<repo>/; the deploy workflow
  // sets BASE_PATH accordingly. Defaults to "/" for local dev and custom domains.
  base: process.env.BASE_PATH || '/',
})
