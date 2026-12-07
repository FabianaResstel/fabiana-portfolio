import { useLanguage } from '../i18n/LanguageContext.js'
import { whatsappLink } from '../config.js'
import './Services.css'

function Services() {
  const { t } = useLanguage()
  const s = t.services

  return (
    <div className="services">
      <h2 id="services-title" className="services__title">{s.title}</h2>
      <p className="services__intro">{s.intro}</p>

      <ul className="services__list">
        {s.packages.map((pkg) => (
          <li key={pkg.id} className="service-card">
            <h3 className="service-card__name">{pkg.name}</h3>
            <p className="service-card__description">{pkg.description}</p>
            <p className="service-card__price">
              <span className="service-card__from">{s.from}</span>
              <span className="service-card__amount">{pkg.price}</span>
            </p>
            <a
              className="service-card__button"
              href={whatsappLink(s.whatsappMessage.replace('{package}', pkg.name))}
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.button}
              <span className="visually-hidden"> {pkg.name} {s.newTab}</span>
            </a>
          </li>
        ))}
      </ul>

      <ul className="services__notes">
        {s.notes.map((note) => (
          <li
            key={note.label ?? note.text}
            className={`services__note${note.highlight ? ' services__note--highlight' : ''}`}
          >
            {note.emoji && (
              <span className="services__note-emoji" aria-hidden="true">
                {note.emoji}{' '}
              </span>
            )}
            {note.label && <strong className="services__note-label">{note.label}</strong>}
            {note.label && ' '}
            {note.text}
            {/* A note can also hold a short list, like the Extras */}
            {note.items && (
              <ul className="services__note-items">
                {note.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Services
