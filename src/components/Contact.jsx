import { useLanguage } from '../i18n/LanguageContext.js'
import { whatsappLink, contactEmail, instagramHandle } from '../config.js'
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

function Contact() {
  const { t } = useLanguage()
  const c = t.contact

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
          {c.email}
        </a>
        <span className="contact__dot" aria-hidden="true">·</span>
        <a
          className="contact__link"
          href={`https://instagram.com/${instagramHandle}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          @{instagramHandle}
          <span className="visually-hidden"> {c.instagramNewTab}</span>
        </a>
      </p>
    </div>
  )
}

export default Contact
