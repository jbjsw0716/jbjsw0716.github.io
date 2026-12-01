import { ArrowRight, Image as ImageIcon } from 'lucide-react'
import { Icon } from './Icon'
import { rememberListNavigation } from './PortfolioLists'
import '../styles/catalog.css'

export function CatalogHero({ title, description, keywords, image, kicker, kickerLang }) {
  return (
    <section className="catalog-hero" aria-labelledby="catalog-title">
      <img className="catalog-hero-image" src={image} alt="" fetchPriority="high" />
      <div className="wrap catalog-hero-content">
        {kicker && <p className="page-hero-kicker catalog-hero-kicker" lang={kickerLang}>{kicker}</p>}
        <h1 id="catalog-title" className="page-hero-title">{title}</h1>
        <p className="page-hero-description catalog-hero-description">{description}</p>
        {keywords?.length > 0 && <ul className="catalog-keywords" role="list" aria-label="주요 키워드">
          {keywords.map(([Glyph, label]) => <li key={label}><Glyph size={17} aria-hidden="true" />{label}</li>)}
        </ul>}
      </div>
    </section>
  )
}

export function CatalogLink({ entry, section, ...props }) {
  return <a href={`#/${section}/${entry.id}`} onClick={(event) => rememberListNavigation(event, section)} {...props} />
}

export function CatalogImage({ image }) {
  return image?.src ? <img src={image.src} alt={image.alt ?? ''} loading="lazy" decoding="async" /> :
    <ImageIcon size={34} aria-hidden="true" />
}

export function CatalogTags({ tags }) {
  return (
    <ul className="catalog-tags" role="list" aria-label="관련 기술">
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  )
}

export function CatalogDetailLink({ entry, section, compact = false }) {
  return (
    <CatalogLink entry={entry} section={section} className={compact ? 'catalog-detail-icon' : 'catalog-action catalog-action-primary'}
      aria-label={`${entry.title} 상세 보기`}>
      {!compact && '상세 보기'}<ArrowRight size={17} aria-hidden="true" />
    </CatalogLink>
  )
}

const resourceLabels = { github: 'GitHub', play: '시연 영상' }

export function CatalogResources({ entry }) {
  const links = entry.links ?? (entry.url ? [{ url: entry.url, icon: 'github' }] : [])

  return links.filter(({ icon, url }) => resourceLabels[icon] && url).map(({ icon, url }) => (
    <a className="catalog-action" href={url} key={url} target="_blank" rel="noopener noreferrer"
      aria-label={`${entry.title} ${resourceLabels[icon]} (새 탭)`}>
      <Icon name={icon} size={17} />{resourceLabels[icon]}
    </a>
  ))
}
