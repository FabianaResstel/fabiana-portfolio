import { useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './LanguageContext.js'
import en from './en.json'
import pt from './pt.json'

const texts = { en, pt }

// Value for <html lang="...">
const htmlLang = { en: 'en', pt: 'pt-BR' }

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  useEffect(() => {
    document.documentElement.lang = htmlLang[language]
  }, [language])

  const value = useMemo(
    () => ({ language, setLanguage, t: texts[language] }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
