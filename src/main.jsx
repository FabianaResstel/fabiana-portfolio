import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'
import { languageFromPath } from './i18n/languages.js'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App language={languageFromPath(window.location.pathname)} />
  </StrictMode>
)

// Built pages already contain the HTML (prerendered), so React just attaches to it.
// In dev the root is empty, so React renders from scratch.
if (container.firstElementChild) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
