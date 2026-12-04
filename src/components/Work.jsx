import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.js'
import { projects } from '../data/projects.js'
import './Work.css'

function ProjectImage({ src, alt }) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return <div className="work-card__image work-card__image--placeholder" role="img" aria-label={alt} />
  }

  return (
    <img
      className="work-card__image"
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  )
}

function Work() {
  const { t } = useLanguage()

  return (
    <div className="work">
      <h2 id="work-title" className="work__title">{t.work.title}</h2>
      <p className="work__intro">{t.work.intro}</p>

      <ul className="work__list">
        {projects.map((project) => {
          const text = t.work.projects[project.id]
          return (
            <li key={project.id} className="work-card">
              <ProjectImage src={project.image} alt={text.alt} />
              <div className="work-card__body">
                <h3 className="work-card__name">{text.name}</h3>
                <p className="work-card__label">{text.label}</p>
                <p className="work-card__problem">{text.problem}</p>
                <a
                  className="work-card__link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.work.viewLive}
                  <span className="visually-hidden"> {t.work.newTab}</span>
                </a>
                <a
                  className="work-card__instagram"
                  href={`https://www.instagram.com/${project.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @{project.instagram}
                  <span className="visually-hidden"> {t.work.instagramNewTab}</span>
                </a>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Work
