/* Build step: renders the React page to HTML and writes it into dist/index.html,
   so search engines and slow phones see the full page before JavaScript runs. */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const htmlPath = path.join(root, 'dist/index.html')
const serverEntry = path.join(root, 'dist-ssr/entry-server.js')

const { render } = await import(pathToFileURL(serverEntry).href)
const html = fs.readFileSync(htmlPath, 'utf8')
if (!html.includes('<!--app-html-->')) throw new Error('Marker <!--app-html--> not found in dist/index.html')
fs.writeFileSync(htmlPath, html.replace('<!--app-html-->', render()))
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('✓ Pre-rendered dist/index.html')
