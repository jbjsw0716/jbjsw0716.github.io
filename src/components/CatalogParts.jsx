import { useEffect, useId, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Image as ImageIcon } from 'lucide-react'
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

function CatalogVideoMenu({ title, videos, buttonClassName }) {
  const [openMode, setOpenMode] = useState(null)
  const menu = useRef(null)
  const trigger = useRef(null)
  const listId = useId()

  useEffect(() => {
    if (!openMode) return

    function dismissOutside(event) {
      if (!menu.current.contains(event.target)) setOpenMode(null)
    }

    function dismissOnEscape(event) {
      if (event.key !== 'Escape') return
      const menuHasFocus = menu.current.contains(document.activeElement)
      if (menuHasFocus || menu.current.closest('dialog[open]')) event.preventDefault()
      if (menuHasFocus) trigger.current.focus()
      setOpenMode(null)
    }

    document.addEventListener('pointerdown', dismissOutside)
    document.addEventListener('keydown', dismissOnEscape)
    return () => {
      document.removeEventListener('pointerdown', dismissOutside)
      document.removeEventListener('keydown', dismissOnEscape)
    }
  }, [openMode])

  return (
    <div className="catalog-video-menu" ref={menu}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setOpenMode((mode) => mode ?? 'hover')
      }}
      onPointerLeave={() => {
        if (!menu.current.contains(document.activeElement)) setOpenMode((mode) => mode === 'hover' ? null : mode)
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpenMode(null)
      }}>
      <button className={`${buttonClassName} catalog-video-toggle`} type="button" ref={trigger}
        aria-expanded={Boolean(openMode)} aria-controls={listId} aria-label={`${title} 시연 영상 ${videos.length}개`}
        onClick={() => setOpenMode((mode) => mode === 'pinned' ? null : 'pinned')}>
        <Icon name="play" size={17} />시연 영상<ChevronDown size={14} aria-hidden="true" />
      </button>
      <div className="catalog-video-panel" id={listId} hidden={!openMode}>
        <ul className="catalog-video-links" aria-label="시연 영상 목록">
          {videos.map(({ label, url }) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} (새 탭)`}>
                {label}<Icon name="external" size={15} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function CatalogResources({ entry, detail = false }) {
  const links = entry.links ?? (entry.url ? [{ label: 'GitHub 저장소', url: entry.url, icon: 'github' }] : [])
  const available = links.filter(({ icon, url }) => url && (detail || resourceLabels[icon]))
  const videos = available.filter(({ icon }) => icon === 'play')
  const groupedVideos = videos.length > 1
  const buttonClassName = detail ? 'button button-secondary' : 'catalog-action'

  return (
    <>
      {available.filter(({ icon }) => !groupedVideos || icon !== 'play').map(({ label, icon, url }) => {
        const text = detail ? label : resourceLabels[icon]
        return (
          <a className={buttonClassName} href={url} key={url} target="_blank" rel="noopener noreferrer"
            aria-label={`${detail ? text : `${entry.title} ${text}`} (새 탭)`}>
            <Icon name={icon || 'external'} size={detail ? 19 : 17} />{text}
          </a>
        )
      })}
      {groupedVideos && <CatalogVideoMenu title={entry.title} videos={videos} buttonClassName={buttonClassName} />}
    </>
  )
}
