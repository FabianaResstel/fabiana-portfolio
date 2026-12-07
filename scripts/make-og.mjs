// Builds the Open Graph link-preview images (1200x630 JPEG), one per language:
//   public/og-image.jpg     (English)
//   public/og-image-pt.jpg  (Portuguese)
// Run with "npm run og". Not part of the normal build: the files it writes to
// public/ are committed, so only run it again if the design or wording changes.
//
// Each image is an HTML page rendered by Playwright's Chromium, using the local
// Fraunces and Inter font files (embedded as data URLs, so nothing is fetched
// from the network), then saved as a JPEG with sharp (which writes no metadata).
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { SITE_URL } from '../src/config.js'

const require = createRequire(import.meta.url)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')

const WIDTH = 1200
const HEIGHT = 630
const MAX_BYTES = 300 * 1024

const CREAM = '#FBF6EF'
const TERRACOTTA = '#B84A33'
const DEEP_BROWN = '#2E1F1A'
const SOFT_BROWN = '#5A4840'
const MUSTARD = '#E9B44C'

const pages = [
  {
    file: 'og-image.jpg',
    lang: 'en',
    headline: 'Websites &amp; apps for small businesses and makers',
    pill: '$0/month to keep your site online',
  },
  {
    file: 'og-image-pt.jpg',
    lang: 'pt-BR',
    headline: 'Sites e apps para pequenos negócios e artesãos',
    pill: 'R$0 por mês para manter seu site no ar',
  },
]
const footer = new URL(SITE_URL).hostname

function dataUrl(file, type) {
  return `data:${type};base64,${fs.readFileSync(file).toString('base64')}`
}

function fontFile(name) {
  try {
    return require.resolve(`@fontsource/${name}`)
  } catch {
    throw new Error(`Font file @fontsource/${name} not found. Install it with: npm install -D @fontsource/${name.split('/')[0]}`)
  }
}

const fonts = {
  fraunces500: dataUrl(fontFile('fraunces/files/fraunces-latin-500-normal.woff2'), 'font/woff2'),
  inter400: dataUrl(fontFile('inter/files/inter-latin-400-normal.woff2'), 'font/woff2'),
  inter500: dataUrl(fontFile('inter/files/inter-latin-500-normal.woff2'), 'font/woff2'),
}
const photo = dataUrl(path.join(publicDir, 'images', 'fabiana.jpg'), 'image/jpeg')

// Layout: 60px+ safe margin on every side. Photo and text sit as a group
// around the middle, so a centered square crop (x 285-915) keeps the face
// and most of the headline.
function html({ lang, headline, pill }) {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: 'Fraunces'; font-weight: 500; src: url(${fonts.fraunces500}) format('woff2'); }
  @font-face { font-family: 'Inter'; font-weight: 400; src: url(${fonts.inter400}) format('woff2'); }
  @font-face { font-family: 'Inter'; font-weight: 500; src: url(${fonts.inter500}) format('woff2'); }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
  body {
    background: ${CREAM};
    color: ${DEEP_BROWN};
    font-family: 'Inter', sans-serif;
    position: relative;
  }
  .main {
    position: absolute;
    left: 100px; right: 90px; top: 60px; bottom: 120px;
    display: flex;
    align-items: center;
    gap: 56px;
  }
  .photo {
    flex: none;
    width: 360px; height: 360px;
    border-radius: 50%;
    border: 6px solid ${TERRACOTTA};
    padding: 8px;
    background: ${CREAM};
  }
  .photo img {
    display: block;
    width: 100%; height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
  h1 {
    font-family: 'Fraunces', serif;
    font-weight: 500;
    font-size: 60px;
    line-height: 1.1;
    letter-spacing: -0.01em;
    color: ${DEEP_BROWN};
  }
  .pill {
    display: inline-block;
    margin-top: 32px;
    background: ${MUSTARD};
    color: ${DEEP_BROWN};
    font-weight: 500;
    font-size: 26px;
    padding: 12px 26px;
    border-radius: 999px;
  }
  footer {
    position: absolute;
    left: 0; right: 0; bottom: 60px;
    text-align: center;
    font-size: 22px;
    font-weight: 400;
    color: ${SOFT_BROWN};
  }
</style>
</head>
<body>
  <div class="main">
    <div class="photo"><img src="${photo}" alt="" /></div>
    <div class="text">
      <h1>${headline}</h1>
      <div class="pill">${pill}</div>
    </div>
  </div>
  <footer>${footer}</footer>
</body>
</html>`
}

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 })
  for (const item of pages) {
    await page.setContent(html(item), { waitUntil: 'load' })
    await page.evaluate(() => document.fonts.ready)
    const png = await page.screenshot({ type: 'png' })

    // Lower the quality only if the file would go over the size limit
    let quality = 88
    let jpeg
    do {
      jpeg = await sharp(png).jpeg({ quality, mozjpeg: true }).toBuffer()
      quality -= 4
    } while (jpeg.length > MAX_BYTES && quality > 50)

    fs.writeFileSync(path.join(publicDir, item.file), jpeg)
    console.log(`public/${item.file}  ${(jpeg.length / 1024).toFixed(1)} KB  (quality ${quality + 4})`)
  }
} finally {
  await browser.close()
}
