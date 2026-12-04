import { useLanguage } from '../i18n/LanguageContext.js'
import './Header.css'

const LANGUAGES = ['en', 'pt']

function Header() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <header className="header">
      <p className="header__name">{t.header.name}</p>

      <div className="lang-toggle" role="group" aria-label={t.header.languageToggleLabel}>
        {LANGUAGES.map((code) => (
          <button
            key={code}
            type="button"
            lang={code === 'pt' ? 'pt-BR' : 'en'}
            className={`lang-toggle__button${language === code ? ' is-active' : ''}`}
            aria-pressed={language === code}
            aria-label={t.header.languages[code].label}
            onClick={() => setLanguage(code)}
          >
            {t.header.languages[code].short}
          </button>
        ))}
      </div>
    </header>
  )
}

export default Header
