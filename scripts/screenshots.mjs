// Takes homepage screenshots of each project for the Work cards.
// Run with "npm run screenshots". Needs Chromium once: "npx playwright install chromium".
// To redo only some, name the files: npm run screenshots -- estacao-araguaya.jpg
//
// Each shot matches its card's image frame in src/components/Work.css:
//   client cards  (.work-card__image)    16:10 -> 1280x800 capture -> 1200x750
//   concept cards (.concept-card__image) 16:9  -> 1280x720 capture -> 1200x675
// The page is captured at 1280 wide, then resized to 1200 wide as a JPEG
// (quality 80, no metadata) in public/images. If you change a capture height,
// update that card's frame and the width/height in src/data/projects.js too.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'images')

const VIEWPORT_WIDTH = 1280
const OUTPUT_WIDTH = 1200
const QUALITY = 80
const MAX_BYTES = 150 * 1024

// height = capture height at 1280 wide
const allShots = [
  { file: 'poucas-boas-bolsas.jpg', url: 'https://poucas-i-boas.netlify.app/', height: 816 },
  { file: 'estacao-araguaya.jpg', url: 'https://restaurante-estacao-araguaya.netlify.app/', height: 800 },
  { file: 'lapaz-hostel.jpg', url: 'https://fabianaresstel-lapazhostel.netlify.app/', height: 720 },
  { file: 'vitoria-travel.jpg', url: 'https://fabianaresstel-travel-website.netlify.app/', height: 720 },
]

const only = process.argv.slice(2)
const unknown = only.filter((name) => !allShots.some((shot) => shot.file === name))
if (unknown.length) {
  console.error(`Unknown file(s): ${unknown.join(', ')}`)
  process.exit(1)
}
const shots = only.length ? allShots.filter((shot) => only.includes(shot.file)) : allShots

// Buttons that usually close cookie banners or popups (accept/close, EN and PT)
const DISMISS_SELECTORS = [
  'button:text-matches("^(accept|accept all|allow all|agree|got it|ok|okay|close|aceitar|aceito|concordo|entendi|fechar)$", "i")',
  '[aria-label*="close" i]',
  '[aria-label*="fechar" i]',
  '#onetrust-accept-btn-handler',
  '.cc-btn.cc-dismiss',
]

async function dismissPopups(page) {
  for (const selector of DISMISS_SELECTORS) {
    const buttons = page.locator(selector)
    const count = await buttons.count().catch(() => 0)
    for (let i = 0; i < count; i++) {
      const button = buttons.nth(i)
      if (await button.isVisible().catch(() => false)) {
        await button.click({ timeout: 2000 }).catch(() => {})
        await page.waitForTimeout(400)
      }
    }
  }
}

// Waits for web fonts and for the images in the first screen (lazy images further
// down never load, so they are skipped). Gives up after 15 s per page.
// Hides the floating "Powered by Netlify" badge Netlify adds to some deploys
async function hideNetlifyBadge(page) {
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('body *')) {
      const style = getComputedStyle(el)
      if ((style.position === 'fixed' || style.position === 'sticky') && /powered by\s*netlify/i.test(el.textContent || '')) {
        el.style.setProperty('display', 'none', 'important')
      }
    }
    // The badge can live in a shadow root or iframe host; hide those hosts too
    for (const el of document.querySelectorAll('#nl-badge-frame, iframe[id*="badge" i], [id*="netlify" i]')) {
      el.style.setProperty('display', 'none', 'important')
    }
  })
}

async function waitForFontsAndImages(page) {
  await page.evaluate(async () => {
    const inView = (img) => {
      const r = img.getBoundingClientRect()
      return r.bottom > 0 && r.top < window.innerHeight && r.width > 0
    }
    const ready = (async () => {
      await document.fonts.ready
      const images = Array.from(document.images).filter((img) => inView(img) && !img.complete)
      await Promise.all(
        images.map((img) => new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true })
          img.addEventListener('error', resolve, { once: true })
        })),
      )
    })()
    await Promise.race([ready, new Promise((resolve) => setTimeout(resolve, 15000))])
  })
}

// Some sites keep a connection open, so "networkidle" may never come
async function settleNetwork(page) {
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {})
}

const browser = await chromium.launch()
try {
  for (const shot of shots) {
    const page = await browser.newPage({ viewport: { width: VIEWPORT_WIDTH, height: shot.height } })

    console.log(`Capturing ${shot.url}`)
    await page.goto(shot.url, { waitUntil: 'load', timeout: 60000 })
    await settleNetwork(page)
    await waitForFontsAndImages(page)
    await dismissPopups(page)
    await hideNetlifyBadge(page)
    await page.evaluate(() => window.scrollTo(0, 0))
    await settleNetwork(page)
    await waitForFontsAndImages(page)
    await page.waitForTimeout(800) // let entrance animations settle

    const png = await page.screenshot({ type: 'png' })
    await page.close()

    // sharp drops all metadata unless asked to keep it
    const outPath = path.join(outDir, shot.file)
    await sharp(png)
      .resize({ width: OUTPUT_WIDTH })
      .jpeg({ quality: QUALITY, mozjpeg: true })
      .toFile(outPath)

    const { size } = fs.statSync(outPath)
    const kb = (size / 1024).toFixed(1)
    const warning = size > MAX_BYTES ? '  (over 150 KB)' : ''
    console.log(`${shot.file}  ${kb} KB${warning}`)
  }
} finally {
  await browser.close()
}
