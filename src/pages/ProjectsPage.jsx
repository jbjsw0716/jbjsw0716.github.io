import { useEffect, useRef, useState } from 'react'
import { Check, CodeXml, Layers3, ListChecks, Monitor, Star, TrendingUp, UserRound, UsersRound } from 'lucide-react'
import { CatalogDetailLink, CatalogHero, CatalogImage, CatalogLink, CatalogResources, CatalogTags } from '../components/CatalogParts'
import { projects } from '../data/projects'
import { projectCases } from '../data/projectCases'
import heroImage from '../assets/images/projects-workspace-hero.webp'
import '../styles/projects.css'

const keywords = [[CodeXml, '실무 중심 경험'], [Layers3, '서비스 개발 역량'], [UsersRound, '협업과 문제 해결'], [TrendingUp, '지속적인 개선']]

function ProjectFact({ icon: Glyph, label, children }) {
  return (
    <div className="catalog-project-fact">
      <dt><Glyph size={17} aria-hidden="true" />{label}</dt><dd>{children}</dd>
    </div>
  )
}

function ProjectCard({ project }) {
  const { title, description, type, institution, status, featured, features, image, tags, stack } = project
  const inProgress = status === '개발 중'
  const emphasisTarget = useRef(null)
  const [emphasisVisible, setEmphasisVisible] = useState(false)

  useEffect(() => {
    const target = emphasisTarget.current
    if (!target || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setEmphasisVisible(true)
      observer.disconnect()
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  const detail = projectCases[project.id]
  const role = detail?.role ?? project.role
  const overview = detail?.topic ?? project.overview
  const technologies = tags?.length ? tags : stack

  return (
    <article className={`catalog-project-card catalog-panel${featured ? ' catalog-project-featured' : ''}`}
      ref={featured && !inProgress ? emphasisTarget : undefined} data-emphasis-visible={emphasisVisible || undefined}>
      <CatalogLink entry={project} section="projects" className="catalog-project-media catalog-media"
        aria-label={`${title} 이미지로 상세 보기`}><CatalogImage image={image} /></CatalogLink>
      <div className="catalog-project-copy">
        <div className="catalog-project-heading">
          <h2><CatalogLink entry={project} section="projects">{title}</CatalogLink></h2>
          <div className="catalog-meta">
            {type && <span>{type}</span>}
            {institution && <span>{institution}</span>}
            {featured && <span className="project-featured-badge"><Star size={12} aria-hidden="true" />대표 프로젝트</span>}
            {status && <span className={inProgress ? 'project-status-active' : undefined}
              ref={inProgress ? emphasisTarget : undefined}>{status}</span>}
          </div>
        </div>
        <p className="catalog-project-description">{description}</p>
        <dl className="catalog-project-facts">
          {type && <ProjectFact icon={Monitor} label="프로젝트 유형">{type}</ProjectFact>}
          {role && <ProjectFact icon={UserRound} label="담당 역할">{role}</ProjectFact>}
          {overview && <ProjectFact icon={Layers3} label="프로젝트 개요">{overview}</ProjectFact>}
          {features?.length > 0 && (
            <ProjectFact icon={ListChecks} label="핵심 기능">
              <ul className="catalog-project-features" role="list">
                {features.slice(0, 4).map((feature) => <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>)}
              </ul>
            </ProjectFact>
          )}
          {technologies?.length > 0 && <ProjectFact icon={CodeXml} label="사용 기술"><CatalogTags tags={technologies} /></ProjectFact>}
        </dl>
        <div className="catalog-project-actions">
          <CatalogDetailLink entry={project} section="projects" /><CatalogResources entry={project} />
        </div>
      </div>
    </article>
  )
}

export function ProjectsPage() {
  return (
    <div className="catalog-page projects-page">
      <CatalogHero title="프로젝트" kicker="PROJECT CASES" kickerLang="en" image={heroImage} keywords={keywords}
        description="프로젝트마다 맡은 일과 구현 과정에서 내린 판단을 정리했습니다. 코드와 시연 자료도 함께 볼 수 있습니다." />
      <ul className="wrap catalog-project-list" role="list" aria-label="대표 프로젝트">
        {projects.map((project) => <li key={project.id}><ProjectCard project={project} /></li>)}
      </ul>
    </div>
  )
}
