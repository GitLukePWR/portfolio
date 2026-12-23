// Writes the finished page into dist/index.html, so it can be read before any
// script runs. The browser then picks up from there.
import { readFile, rm, writeFile } from 'node:fs/promises'

const page = new URL('../dist/index.html', import.meta.url)
const { render } = await import(new URL('../.prerender/entry-server.js', import.meta.url).href)

const template = await readFile(page, 'utf8')
if (!template.includes('<!--app-->')) throw new Error('dist/index.html has no <!--app--> marker')

const html = template.replace('<!--app-->', () => render())
await writeFile(page, html)
await rm(new URL('../.prerender', import.meta.url), { recursive: true })

console.log(`Prerendered dist/index.html (${(html.length / 1024).toFixed(1)} kB)`)
