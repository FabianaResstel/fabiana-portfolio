import { useEffect, useMemo } from 'react'
import { LanguageContext } from './LanguageContext.js'
import { htmlLang } from './languages.js'
import en from './en.json'
import pt from './pt.json'

const texts = { en, pt }

// The language is fixed per page ("/" = English, "/pt/" = Portuguese).
export function LanguageProvider({ language, children }) {
  useEffect(() => {
    document.documentElement.lang = htmlLang[language]
    document.title = texts[language].seo.title
  }, [language])

  const value = useMemo(() => ({ language, t: texts[language] }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
