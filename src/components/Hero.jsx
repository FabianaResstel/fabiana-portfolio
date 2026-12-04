import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.js'
import { whatsappLink } from '../config.js'
import './Hero.css'

function Hero() {
  const { t } = useLanguage()
  const [isNoteOpen, setIsNoteOpen] = useState(false)

  return (
    <section className="hero">
      <p className="hero__byline">{t.hero.byline}</p>

      <h1 className="hero__headline">{t.hero.headline}</h1>

      <p className="hero__pill">{t.hero.pill}</p>

      <button
        type="button"
        className="hero__how"
        aria-expanded={isNoteOpen}
        aria-controls="hero-how-note"
        onClick={() => setIsNoteOpen((open) => !open)}
      >
        {t.hero.howButton}
      </button>

      <div
        id="hero-how-note"
        className={`hero__note${isNoteOpen ? ' is-open' : ''}`}
        aria-hidden={!isNoteOpen}
      >
        <div className="hero__note-inner">
          <p>{t.hero.howNote}</p>
        </div>
      </div>

      <p className="hero__subline">{t.hero.subline}</p>

      <a
        className="hero__cta"
        href={whatsappLink(t.hero.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t.hero.cta}
        <span className="visually-hidden"> {t.hero.ctaNewTab}</span>
      </a>

      <a className="hero__see-work" href="#work">
        {t.hero.seeWork}
      </a>
    </section>
  )
}

export default Hero
