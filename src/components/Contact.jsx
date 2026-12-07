import { useLanguage } from '../i18n/LanguageContext.js'
import {
  whatsappLink,
  contactEmail,
  instagramHandles,
  instagramUrl,
  primaryContact,
  primaryContactLink,
} from '../config.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import InstagramIcon from './InstagramIcon.jsx'
import './Contact.css'

// Small outline icon for the email link; currentColor follows the link color.
function EmailIcon() {
  return (
    <svg className="contact__link-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Contact() {
  const { t, language } = useLanguage()
  const c = t.contact
  const instagramHandle = instagramHandles[language]
  const isInstagram = primaryContact[language] === 'instagram'

  const emailLink = (
    <a className="contact__link" href={`mailto:${contactEmail}`}>
      <EmailIcon />
      {c.email}
    </a>
  )
  const dot = <span className="contact__dot" aria-hidden="true">·</span>

  return (
    <div className="contact">
      <h2 id="contact-title" className="contact__title">{c.title}</h2>
      <p className="contact__text">{c.text}</p>

      {/* Main button: the language's main channel (set in config.js) */}
      <a
        className="contact__main"
        href={primaryContactLink(language, c.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {isInstagram ? (
          <InstagramIcon className="contact__icon" size={22} />
        ) : (
          <WhatsAppIcon className="contact__icon" />
        )}
        {isInstagram ? c.instagramButton : c.whatsappButton}
        <span className="visually-hidden"> {isInstagram ? c.instagramButtonNewTab : c.whatsappNewTab}</span>
      </a>

      {/* Secondary links: the other channels (never repeat the main one) */}
      {isInstagram ? (
        <p className="contact__links">
          <a
            className="contact__link"
            href={whatsappLink(c.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="contact__link-icon" size={18} />
            {c.whatsappLink}
            <span className="visually-hidden"> {c.whatsappLinkNewTab}</span>
          </a>
          {dot}
          {emailLink}
        </p>
      ) : (
        <p className="contact__links">
          {emailLink}
          {dot}
          <a
            className="contact__link"
            href={instagramUrl(instagramHandle)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon className="contact__link-icon" />
            @{instagramHandle}
            <span className="visually-hidden"> {c.instagramNewTab}</span>
          </a>
        </p>
      )}
    </div>
  )
}

export default Contact
