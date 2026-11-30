import { Icon } from './Icon'

export function SkillsList({ skills }) {
  return (
    <ul className="skills-grid">
      {skills.map(({ name, image }) => (
        <li key={name}>
          <img src={image} alt="" width="30" height="30" />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  )
}

export function rememberListNavigation(event, section) {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  if (window.location.hash !== `#/${section}`) return
  event.preventDefault()
  window.location.hash = event.currentTarget.hash
  window.history.replaceState({ ...window.history.state, portfolioModal: true }, '')
}

export function EntryList({ entries, section, className = '', heading: Heading = 'h2' }) {
  return (
    <ul className={`projects-grid ${className}`.trim()}>
      {entries.map(({ id, type, institution, status, tone, title, description, tags, image }) => (
        <li key={id}>
          <article className="project-card">
            <img className="project-thumbnail" src={image.src} alt="" width="480" height="320"
              style={{ objectPosition: image.thumbnailPosition }} loading="lazy" decoding="async" />
            <div className="project-copy">
              <div className="project-meta">
                <span className={`project-type ${tone ?? 'cool'}`}>{type}</span>
                {status && <span className="entry-status">{status}</span>}
                {institution && <span>{institution}</span>}
              </div>
              <Heading><a className="project-link" href={`#/${section}/${id}`} onClick={(event) => rememberListNavigation(event, section)}>{title}</a></Heading>
              <p>{description}</p>
              <div className="project-bottom">
                <ul className="tags" aria-label="주요 기술">
                  {tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <span className="project-arrow"><Icon name="arrowRight" size={16} /></span>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  )
}
