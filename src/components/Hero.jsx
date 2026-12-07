import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.js'
import { primaryContact, primaryContactLink } from '../config.js'
import InstagramIcon from './InstagramIcon.jsx'
import './Hero.css'

function Hero() {
  const { t, language } = useLanguage()
  const [isNoteOpen, setIsNoteOpen] = useState(false)
  const isInstagram = primaryContact[language] === 'instagram'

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
        href={primaryContactLink(language, t.hero.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {isInstagram && <InstagramIcon className="hero__cta-icon" size={20} />}
        {isInstagram ? t.hero.instagramCta : t.hero.cta}
        <span className="visually-hidden"> {isInstagram ? t.hero.instagramCtaNewTab : t.hero.ctaNewTab}</span>
      </a>

      <a className="hero__see-work" href="#work">
        {t.hero.seeWork}
      </a>
    </section>
  )
}

export default Hero
