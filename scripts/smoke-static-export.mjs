import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'out')

const index = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
const cssDir = path.join(outDir, '_next/static/css')
const cssText = fs
  .readdirSync(cssDir)
  .map((f) => fs.readFileSync(path.join(cssDir, f), 'utf8'))
  .join('')

const checks = [
  ['physics toggle markup', /physics-toggle-switch/.test(index)],
  ['projects anchor', index.includes('id="projects"')],
  ['physics CSS class token', /physics-controls-panel/.test(cssText)],
  ['github pages image paths', index.includes('/huy-portfolio/images/')],
]

const chunkDir = path.join(outDir, '_next/static/chunks')
const chunks = fs.readdirSync(chunkDir).filter(f => f.endsWith('.js'))
const chunkText = chunks.map(f => fs.readFileSync(path.join(chunkDir, f), 'utf8')).join('\n')
checks.push(['matter-js chunk', /matter-js 0\.19\.0/.test(chunkText)])
checks.push(['physics lazy chunk', /PhysicsScene/.test(chunkText)])
checks.push(['reduced motion guard', /prefers-reduced-motion/.test(chunkText)])

const notFound = fs.readFileSync(path.join(outDir, '404.html'), 'utf8')
checks.push(['404 export', notFound.includes('404') || notFound.toLowerCase().includes('not found')])

for (const imgPath of ['/huy-portfolio/images/cpu.jpg', '/huy-portfolio/images/Github-Logo.png']) {
  const file = path.join(outDir, imgPath.replace('/huy-portfolio/', ''))
  checks.push([`asset file ${imgPath}`, fs.existsSync(file)])
}

const failed = checks.filter(([, ok]) => !ok)
if (failed.length) {
  console.error('smoke-static-export: FAIL')
  for (const [name] of failed) console.error(' -', name)
  process.exit(1)
}
console.log('smoke-static-export: OK (' + checks.length + ' checks)')