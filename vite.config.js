import { defineConfig } from 'vite'

export default defineConfig({
  // Absolute base = the GitHub Pages project path, so the public/ image
  // (referenced as /hero.jpg) resolves correctly under the subpath.
  // For local `vite preview`, the app is served at http://localhost:4173/scroll-reveal/
  base: '/scroll-reveal/',
})
