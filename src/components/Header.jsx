import { useLanguage } from '../i18n/LanguageContext.js'
import { LANGUAGES, htmlLang, languagePath } from '../i18n/languages.js'
import './Header.css'

// Remember the visitor's choice so auto-detect never overrides it.
function saveLanguage(code) {
  try {
    localStorage.setItem('lang', code)
  } catch {
    // Storage blocked (private mode etc.): the link still works.
  }
}

function Header() {
  const { language, t } = useLanguage()

  return (
    <header className="header">
      <p className="header__name">{t.header.name}</p>

      <nav className="lang-toggle" aria-label={t.header.languageToggleLabel}>
        {LANGUAGES.map((code) => (
          <a
            key={code}
            href={languagePath[code]}
            hrefLang={htmlLang[code]}
            lang={htmlLang[code]}
            className={`lang-toggle__button${language === code ? ' is-active' : ''}`}
            aria-current={language === code ? 'page' : undefined}
            aria-label={t.header.languages[code].label}
            onClick={() => saveLanguage(code)}
          >
            {t.header.languages[code].short}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Header
