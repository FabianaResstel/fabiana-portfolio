import { useLanguage } from '../i18n/LanguageContext.js'
import { whatsappLink, contactEmail, instagramHandles, instagramUrl } from '../config.js'
import './Contact.css'

// Simple chat-bubble-with-phone icon; uses currentColor, so it follows the button text color.
function WhatsAppIcon() {
  return (
    <svg className="contact__icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      <path
        d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        fill="currentColor"
        d="M9 7.5c.3-.3.8-.3 1 .1l.8 1.7c.1.3 0 .6-.2.8l-.5.5c.5 1.1 1.4 2 2.5 2.5l.5-.5c.2-.2.5-.3.8-.2l1.7.8c.4.2.4.7.1 1l-.7.7c-.6.6-1.5.7-2.3.3a9 9 0 0 1-4.6-4.6c-.4-.8-.3-1.7.3-2.3z"
      />
    </svg>
  )
}

// Small outline icons for the email and Instagram links; currentColor follows the link color.
function EmailIcon() {
  return (
    <svg className="contact__link-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg className="contact__link-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  )
}

function Contact() {
  const { t, language } = useLanguage()
  const c = t.contact
  const instagramHandle = instagramHandles[language]

  return (
    <div className="contact">
      <h2 id="contact-title" className="contact__title">{c.title}</h2>
      <p className="contact__text">{c.text}</p>

      <a
        className="contact__whatsapp"
        href={whatsappLink(c.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon />
        {c.whatsappButton}
        <span className="visually-hidden"> {c.whatsappNewTab}</span>
      </a>

      <p className="contact__links">
        <a className="contact__link" href={`mailto:${contactEmail}`}>
          <EmailIcon />
          {c.email}
        </a>
        <span className="contact__dot" aria-hidden="true">·</span>
        <a
          className="contact__link"
          href={instagramUrl(instagramHandle)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <InstagramIcon />
          @{instagramHandle}
          <span className="visually-hidden"> {c.instagramNewTab}</span>
        </a>
      </p>
    </div>
  )
}

export default Contact
