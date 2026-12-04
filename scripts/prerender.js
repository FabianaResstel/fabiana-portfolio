// Runs after "vite build": writes one static HTML page per language, with all text already in it.
//   dist/index.html    -> English ("/")
//   dist/pt/index.html -> Portuguese ("/pt/")
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-ssr')

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const { render, renderHead, LANGUAGES, languagePath, htmlLang } = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.js')).href
)

for (const language of LANGUAGES) {
  const html = template
    .replace('<html lang="en">', `<html lang="${htmlLang[language]}">`)
    .replace('<!--app-head-->', renderHead(language))
    .replace('<!--app-html-->', render(language))

  const outFile = path.join(dist, languagePath[language], 'index.html')
  fs.mkdirSync(path.dirname(outFile), { recursive: true })
  fs.writeFileSync(outFile, html)
  console.log(`prerendered ${languagePath[language]} -> ${path.relative(root, outFile)}`)
}

// The server bundle is only needed during the build
fs.rmSync(serverDir, { recursive: true, force: true })
