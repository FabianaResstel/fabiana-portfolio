import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.js'
import { projects, conceptProjects } from '../data/projects.js'
import './Work.css'

function ProjectImage({ src, alt, className = 'work-card__image' }) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return <div className={`${className} work-card__image--placeholder`} role="img" aria-label={alt} />
  }

  return (
    <img
      className={className}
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

      <div className="work__concept">
        <h3 id="concept-title" className="work__subtitle">{t.work.concept.title}</h3>
        <p className="work__concept-intro">{t.work.concept.intro}</p>

        <ul className="work__list work__list--concept" aria-labelledby="concept-title">
          {conceptProjects.map((project) => {
            const text = t.work.concept.projects[project.id]
            return (
              <li key={project.id} className="concept-card">
                <ProjectImage src={project.image} alt={text.alt} className="concept-card__image" />
                <div className="concept-card__body">
                  <span className="concept-card__tag">{t.work.concept.tag}</span>
                  <h4 className="concept-card__name">{text.name}</h4>
                  <p className="concept-card__label">{text.label}</p>
                  <p className="concept-card__text">{text.problem}</p>
                  <a
                    className="work-card__link"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.work.viewLive}
                    <span className="visually-hidden"> {t.work.newTab}</span>
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default Work
