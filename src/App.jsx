import { useLayoutEffect, useSyncExternalStore } from 'react'
import { Header, Footer } from './components/Layout'
import { Modal } from './components/Modal'
import { projects } from './data/projects'
import { learningEntries } from './data/learning'
import { profile } from './data/profile'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/PortfolioPages'
import { LearningPage } from './pages/LearningPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { TechStackPage } from './pages/TechStackPage'
import { EntryDetails } from './pages/ProjectDetailPage'

const pages = new Map([
  ['/', [HomePage, '']], ['/about', [AboutPage, '소개']],
  ['/skills', [TechStackPage, '기술 스택']], ['/learning', [LearningPage, '학습']],
  ['/projects', [ProjectsPage, '프로젝트']],
])
const legacyRoutes = new Map([
  ['', '/'], ['home', '/'], ['about', '/about'], ['skills', '/skills'],
  ['projects', '/projects'], ['contact', '/'],
])
const collections = { learning: learningEntries, projects }
const subscribe = (callback) => {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}
const getHash = () => window.location.hash

export default function App() {
  const hash = useSyncExternalStore(subscribe, getHash)
  const fragment = hash.slice(1)
  const path = legacyRoutes.get(fragment) ?? fragment
  const detail = /^\/(learning|projects)\/([^/]+)$/.exec(path)
  const activePath = detail ? `/${detail[1]}` : path
  const entry = detail ? collections[detail[1]].find(({ id }) => id === detail[2]) : null
  const [Page, title] = pages.get(activePath) ?? []
  const pageTitle = entry?.title ?? title ?? '페이지를 찾을 수 없습니다'
  const isContact = fragment === 'contact'

  useLayoutEffect(() => {
    const siteTitle = `${profile.name}의 개발 포트폴리오`
    document.title = pageTitle ? `${pageTitle} | ${siteTitle}` : siteTitle
  }, [pageTitle])

  useLayoutEffect(() => {
    if (isContact) document.getElementById('contact')?.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [activePath, isContact])

  const closeDetail = () => {
    if (window.history.state?.portfolioModal) window.history.back()
    else window.location.replace(`#${activePath}`)
  }

  return (
    <>
      <a className="skip-link" href="#content" onClick={(event) => {
        event.preventDefault()
        document.getElementById('content')?.focus()
      }}>본문 바로가기</a>
      <Header activePath={activePath} isDetail={Boolean(entry)} />
      <main id="content" tabIndex={-1}>
        {Page && (!detail || entry) ? <Page /> : (
          <div className="detail-page">
            <div className="wrap detail-inner detail-header">
              <h1>{detail ? '항목을 찾을 수 없습니다' : '페이지를 찾을 수 없습니다'}</h1>
              <a className="back-link" href={detail ? `#${activePath}` : '#/'}>{detail ? '목록으로 돌아가기' : '홈으로 돌아가기'}</a>
            </div>
          </div>
        )}
      </main>
      <Footer />
      {entry && <Modal key={path} title={entry.title} label={[entry.type, entry.status].filter(Boolean).join(' · ')} onClose={closeDetail}>
        <EntryDetails entry={entry} isLearning={detail[1] === 'learning'} />
      </Modal>}
    </>
  )
}
