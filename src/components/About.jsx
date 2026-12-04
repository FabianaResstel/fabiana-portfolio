import { useLanguage } from '../i18n/LanguageContext.js'
import { profilePhoto } from '../config.js'
import './About.css'

function About() {
  const { t } = useLanguage()
  const a = t.about

  return (
    <div className="about">
      {profilePhoto ? (
        <img
          className="about__photo"
          src={profilePhoto}
          alt={a.photoAlt}
          width="160"
          height="160"
          loading="lazy"
        />
      ) : (
        <div className="about__photo about__photo--placeholder" role="img" aria-label={a.photoAlt}>
          <span aria-hidden="true">F</span>
        </div>
      )}

      <h2 id="about-title" className="about__title">{a.title}</h2>
      <p className="about__role">{a.role}</p>
      <p className="about__text">{a.text}</p>
    </div>
  )
}

export default About
