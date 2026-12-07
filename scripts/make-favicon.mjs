// Builds the site favicon: a terracotta Fraunces "F" on a cream square.
// Run with "npm run favicon". Not part of the normal build: the files it writes
// to public/ are committed, so only run it again if the design changes.
//
// The "F" is turned into a vector path (not <text>), because browsers don't
// load web fonts inside favicons.
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import opentype from 'opentype.js'
import sharp from 'sharp'

const require = createRequire(import.meta.url)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')

const TERRACOTTA = '#B84A33'
const CREAM = '#FBF6EF'
const SIZE = 512 // viewBox size
const RADIUS = 80 // slightly rounded corners
const LETTER_HEIGHT = 0.62 // the "F" takes up this share of the square's height

// Fraunces, weight 500 (same as the About placeholder)
const fontFile = require.resolve('@fontsource/fraunces/files/fraunces-latin-500-normal.woff')
const buffer = fs.readFileSync(fontFile)
const font = opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength))
const glyph = font.charToGlyph('F')

// Scale the glyph so it is LETTER_HEIGHT of the square, then center its outline
const raw = glyph.getPath(0, 0, font.unitsPerEm).getBoundingBox()
const scale = (SIZE * LETTER_HEIGHT) / (raw.y2 - raw.y1)
const fontSize = font.unitsPerEm * scale
const box = glyph.getPath(0, 0, fontSize).getBoundingBox()
const x = (SIZE - (box.x2 - box.x1)) / 2 - box.x1
const y = (SIZE - (box.y2 - box.y1)) / 2 - box.y1
const letter = glyph.getPath(x, y, fontSize).toPathData(1)

function makeSvg(radius) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}">
  <rect width="${SIZE}" height="${SIZE}" rx="${radius}" fill="${CREAM}"/>
  <path fill="${TERRACOTTA}" d="${letter}"/>
</svg>
`
}

const svg = makeSvg(RADIUS)
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svg)
console.log('wrote public/favicon.svg')

async function png(source, size, name, options = {}) {
  let image = sharp(Buffer.from(source), { density: 72 * (size / SIZE) * 4 }).resize(size, size)
  if (options.flatten) image = image.flatten({ background: CREAM })
  await image.png().toFile(path.join(publicDir, name))
  console.log(`wrote public/${name} (${size}x${size})`)
}

await png(svg, 32, 'favicon-32.png')
await png(svg, 192, 'icon-192.png')
await png(svg, 512, 'icon-512.png')
// Apple adds its own rounded corners, so this one is a full square with no transparency
await png(makeSvg(0), 180, 'apple-touch-icon.png', { flatten: true })
