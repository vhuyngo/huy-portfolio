/**
 * Headless smoke test: home + 404 render; physics toggle mounts controls.
 * Run: node scripts/smoke-physics.mjs (dev server on PORT, default 3000)
 */
import { chromium } from 'playwright'

const port = process.env.PORT || 3000
const base = `http://127.0.0.1:${port}/huy-portfolio`

const browser = await chromium.launch()
const page = await browser.newPage()

try {
  const home = await page.goto(`${base}/`, { waitUntil: 'networkidle', timeout: 60000 })
  if (!home || home.status() !== 200) throw new Error(`Home status ${home?.status()}`)

  await page.waitForSelector('.physics-toggle-switch input', { timeout: 15000 })
  await page.waitForSelector('#projects', { timeout: 5000 })

  await page.locator('.physics-toggle-switch input').check({ force: true })
  await page.waitForSelector('.physics-controls-panel', { timeout: 20000 })

  const paused = await page.evaluate(() => document.body.classList.contains('physics-active'))
  if (!paused) throw new Error('physics-active class missing after toggle')

  const notFound = await page.goto(`${base}/404/`, { waitUntil: 'domcontentloaded', timeout: 30000 })
  if (!notFound || notFound.status() !== 200) throw new Error(`404 status ${notFound?.status()}`)

  console.log('smoke-physics: OK')
} finally {
  await browser.close()
}