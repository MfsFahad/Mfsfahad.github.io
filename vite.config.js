import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { PAGES, pageTitle } from './src/routes.js'

// GitHub Pages only serves files that exist, so give each page its own index.html.
function staticPages() {
  let outDir
  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir) },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      for (const page of PAGES) {
        const dir = path.join(outDir, page.path)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(
          path.join(dir, 'index.html'),
          html.replace(/<title>.*?<\/title>/, `<title>${pageTitle(page.title)}</title>`),
        )
      }
      fs.writeFileSync(path.join(outDir, '404.html'), html)
    },
  }
}

export default defineConfig({
  // Set each time the site is built. The footer shows it as "Last updated".
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString()) },
  plugins: [react(), staticPages()],
})
