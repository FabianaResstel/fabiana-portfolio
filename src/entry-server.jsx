// Build-time only (no hot reload here), so exporting helpers is fine.
// oxlint-disable react/only-export-components
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { renderHead } from './seo.js'
export { LANGUAGES, languagePath, htmlLang } from './i18n/languages.js'

// Renders the whole page for one language to an HTML string (used at build time).
export function render(language) {
  return renderToString(
    <StrictMode>
      <App language={language} />
    </StrictMode>,
  )
}
