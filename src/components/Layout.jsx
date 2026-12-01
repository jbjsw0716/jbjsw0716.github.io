import { useRef, useState } from 'react'
import { profile } from '../data/profile'
import { Icon } from './Icon'

const navItems = [
  ['/', '홈'], ['/about', '소개'], ['/skills', '기술 스택'],
  ['/learning', '학습'], ['/projects', '프로젝트'],
]

export function Header({ activePath, isDetail }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const closeMenu = () => {
    if (open) {
      setOpen(false)
      toggle.current?.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape') closeMenu()
    }}>
      <div className="wrap header-inner">
        <a className="brand" href="#/" onClick={closeMenu}>
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} width="50" height="28" alt="" />
          <span>{profile.name}의 개발 포트폴리오</span>
        </a>
        <div className="header-actions">
          <button className="menu-toggle" ref={toggle} type="button" aria-controls="main-nav"
            aria-expanded={open} aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setOpen((previous) => !previous)}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
          <nav id="main-nav" className="site-nav" data-open={open} aria-label="주 메뉴">
            {navItems.map(([path, label]) => (
              <a key={path} href={`#${path}`}
                aria-current={activePath === path ? (isDetail ? 'location' : 'page') : undefined}
                onClick={closeMenu}>
                {label}
              </a>
            ))}
          </nav>
          <a className="header-github" href={profile.github} aria-label="GitHub 프로필"><Icon name="github" size={26} /></a>
        </div>
      </div>
    </header>
  )
}

export function ContactLinks() {
  return (
    <ul className="contact-links">
      <li><a href={`mailto:${profile.email}`}><Icon name="mail" size={19} /> {profile.email}</a></li>
      <li><a href={profile.github} aria-label={`GitHub ${profile.githubHandle}`}><Icon name="github" size={19} /> {profile.githubHandle}</a></li>
    </ul>
  )
}

function FooterQrLinks() {
  return (
    <ul className="footer-qr-list" aria-label="QR 코드">
      {profile.footerQrLinks.map(({ label, url, image }) => (
        <li key={label}>
          {url && image ? (
            <a className="footer-qr-item" href={url}>
              <img className="footer-qr-tile" src={image} width="104" height="104" alt="" loading="lazy" />
              <span>{label}</span>
            </a>
          ) : (
            <div className="footer-qr-item">
              <span className="footer-qr-tile footer-qr-placeholder">
                <Icon name="file" size={22} />
                준비 중
              </span>
              <span>{label}</span>
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

export function Footer() {
  return (
    <footer className="site-footer" id="contact" tabIndex={-1} aria-label="포트폴리오 푸터">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-identity">
            <p className="footer-name" lang="en">{profile.englishName}</p>
            <p>기획하는 개발자</p>
          </div>
          <div className="footer-directory">
            <section className="footer-row" aria-labelledby="footer-contact">
              <h2 id="footer-contact">연락처</h2>
              <ContactLinks />
            </section>
            <nav className="footer-row" aria-labelledby="footer-nav">
              <h2 id="footer-nav">바로가기</h2>
              <ul>{navItems.slice(1).map(([path, label]) => <li key={path}><a href={`#${path}`}>{label}</a></li>)}</ul>
            </nav>
          </div>
          <FooterQrLinks />
        </div>
        <p className="copyright" lang="en">Copyright © {new Date().getFullYear()} {profile.englishName}. All rights reserved.</p>
      </div>
    </footer>
  )
}
