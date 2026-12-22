import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync } from 'node:fs'
import { menu } from './src/data.js'
import { catalog } from './src/catalog.js'

// Makes the built page work from any folder (XAMPP htdocs, Hostinger, or a double-click on index.html)
const plainScript = () => ({
  name: 'plain-script',
  enforce: 'post',
  transformIndexHtml: html => html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/ crossorigin/g, ''),
})

// For hosting: gives every page its own html file, with its own title for Google
const pageFiles = () => ({
  name: 'page-files',
  apply: 'build',
  closeBundle() {
    const html = readFileSync('dist/index.html', 'utf8')
    const page = (file, title, text) => writeFileSync(`dist/${file}`, html
      .replace(/<title>.*?<\/title>/, `<title>${title} | Omni Mech Engineers, Bengaluru</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + text))
    menu.forEach(([name, to]) => to && to !== '/' && page(to.slice(1), name, `${name}: Omni Mech Engineers, storage racks and institutional furniture in Bengaluru.`))
    catalog.forEach(p => page(p.page, p.name, p.intro))
  },
})

export default defineConfig({
  base: './',
  plugins: [react(), plainScript(), pageFiles()],
  build: {
    assetsDir: 'home-assets',
    modulePreload: false,
    chunkSizeWarningLimit: 2000,
    rollupOptions: { output: { format: 'iife' } },
  },
})
