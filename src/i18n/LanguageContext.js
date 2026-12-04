import { createContext, useContext } from 'react'

// Holds the current language ("en" or "pt") and the text for it.
export const LanguageContext = createContext(null)

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) {
    throw new Error('useLanguage must be used inside <LanguageProvider>')
  }
  return value
}
