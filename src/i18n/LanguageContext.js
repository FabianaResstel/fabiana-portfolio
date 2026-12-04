import { createContext, useContext } from 'react'

// Holds the current language ("en" or "pt"), the text for it, and a way to switch.
export const LanguageContext = createContext(null)

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) {
    throw new Error('useLanguage must be used inside <LanguageProvider>')
  }
  return value
}
