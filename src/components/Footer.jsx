import { useLanguage } from '../i18n/LanguageContext.js'
import { githubRepoUrl } from '../config.js'
import './Footer.css'

// Small outline GitHub (cat) icon, same style as the Contact icons; currentColor follows the link color.
function GitHubIcon() {
  return (
    <svg className="footer__icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path
        d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// Opens the "Payment & policies" block before the normal #policies jump scrolls to it.
function openPolicies() {
  const details = document.querySelector('#policies details')
  if (details) details.open = true
}

function Footer() {
  const { t } = useLanguage()
  const f = t.footer

  return (
    <footer className="footer">
      <p className="footer__line">{f.madeWith}</p>
      <p className="footer__line">
        <a className="footer__link" href={githubRepoUrl} target="_blank" rel="noopener noreferrer">
          <GitHubIcon />
          {f.githubLink}
          <span className="visually-hidden"> {f.githubNewTab}</span>
        </a>
      </p>
      <p className="footer__line footer__copyright">
        {f.copyright}
        <br />
        <a className="footer__link footer__policies-link" href="#policies" onClick={openPolicies}>
          {f.policiesLink}
        </a>
      </p>
    </footer>
  )
}

export default Footer
