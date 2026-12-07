import { useEffect, useRef } from 'react'
import { useLanguage } from '../i18n/LanguageContext.js'
import './Policies.css'

// Collapsible "Payment & policies" block, closed by default.
// Opens itself when the page is loaded with #policies in the URL.
function Policies() {
  const { t } = useLanguage()
  const p = t.policies
  const detailsRef = useRef(null)

  useEffect(() => {
    if (window.location.hash === '#policies' && detailsRef.current) {
      detailsRef.current.open = true
    }
  }, [])

  return (
    <section id="policies">
      <details className="policies__details" ref={detailsRef}>
        <summary className="policies__summary">{p.summary}</summary>
        <ul className="policies__list">
          {p.items.map((item) => (
            <li key={item.title} className="policies__item">
              <strong className="policies__term">{item.title}:</strong> {item.text}
            </li>
          ))}
        </ul>
      </details>
    </section>
  )
}

export default Policies
