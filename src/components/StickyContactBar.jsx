import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.js'
import { primaryContact, primaryContactLink } from '../config.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import InstagramIcon from './InstagramIcon.jsx'
import './StickyContactBar.css'

// Sticky contact bar at the bottom of the screen (phones only, hidden by CSS from 768px up).
// It uses the main contact channel of the language (WhatsApp or Instagram, set in config.js).
// It shows only after the visitor scrolls past the top-section main button,
// and hides again while the Contact section is on screen, so there are never two main buttons at once.
function StickyContactBar() {
  const { t, language } = useLanguage()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // This code only runs in the browser (never during the prerender build).
    const heroButton = document.querySelector('.hero__cta')
    const contactSection = document.getElementById('contact')
    if (!heroButton || !contactSection || !('IntersectionObserver' in window)) return

    let isPastHero = false
    let isContactOnScreen = false
    const update = () => setIsVisible(isPastHero && !isContactOnScreen)

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === heroButton) {
          // "Past" = not on screen AND above the top of the screen (scrolled down beyond it).
          isPastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0
        } else {
          isContactOnScreen = entry.isIntersecting
        }
      }
      update()
    })

    observer.observe(heroButton)
    observer.observe(contactSection)
    return () => observer.disconnect()
  }, [])

  const bar = t.stickyBar
  const isInstagram = primaryContact[language] === 'instagram'
  const text = isInstagram ? bar.instagramButton : bar.whatsappButton
  const newTab = isInstagram ? bar.instagramNewTab : bar.whatsappNewTab

  return (
    <div className={`sticky-bar${isVisible ? ' is-visible' : ''}`} inert={!isVisible}>
      <a
        className="sticky-bar__button"
        href={primaryContactLink(language, t.hero.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${text} ${newTab}`}
      >
        {isInstagram ? (
          <InstagramIcon className="sticky-bar__icon" size={20} />
        ) : (
          <WhatsAppIcon className="sticky-bar__icon" size={20} />
        )}
        {text}
      </a>
    </div>
  )
}

export default StickyContactBar
