// The site has one page per language. The language comes from the URL path.
export const LANGUAGES = ['en', 'pt']

// URL path for each language
export const languagePath = { en: '/', pt: '/pt/' }

// Value for <html lang="..."> and hreflang
export const htmlLang = { en: 'en', pt: 'pt-BR' }

export function languageFromPath(pathname) {
  return /^\/pt(\/|$)/.test(pathname) ? 'pt' : 'en'
}
