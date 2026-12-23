import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { headTags, missingDetails } from './src/lib/head.ts'

/** Fills the document head from src/content/profile.ts. */
function profileHead(): Plugin {
  return {
    name: 'profile-head',
    transformIndexHtml: (html) => html.replace('<!--head-->', headTags()),
    closeBundle() {
      const missing = missingDetails()
      if (missing.length > 0 && !this.environment.config.build.ssr) {
        this.info(`Still empty in src/content/profile.ts: ${missing.join(', ')}`)
      }
    },
  }
}

export default defineConfig({
  // Relative paths, so the build works at a domain root or in a subfolder.
  base: './',
  plugins: [react(), tailwindcss(), profileHead()],
  build: { target: 'es2022' },
})
