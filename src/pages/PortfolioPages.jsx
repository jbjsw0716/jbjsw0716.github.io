import { EntryList, SkillsList } from '../components/PortfolioLists'
import { learningEntries } from '../data/learning'
import { awards, career, certifications, education } from '../data/profile'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'

function PortfolioPage({ title, description, children }) {
  return (
    <div className="detail-page portfolio-page">
      <div className="wrap detail-inner">
        <header className="detail-header">
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </header>
        {children}
      </div>
    </div>
  )
}

function ResumeEntries({ items }) {
  return (
    <ul className="resume-list">
      {items.map(({ name, period, subject, description, notes }) => (
        <li key={name}>
          <div className="resume-item-heading"><strong>{name}</strong>{period && <span>{period}</span>}</div>
          {subject && <p className="resume-subject">{subject}</p>}
          {description && <p>{description}</p>}
          {notes?.length > 0 && <ul className="detail-list">{notes.map((note) => <li key={note}>{note}</li>)}</ul>}
        </li>
      ))}
    </ul>
  )
}

export function AboutPage() {
  return (
    <PortfolioPage title="소개">
      <div className="portfolio-sections">
        <section className="detail-section">
          <div className="resume-section-heading"><h2>경력</h2><p>총 2년 2개월</p></div>
          <ResumeEntries items={career} />
        </section>
        <section className="detail-section">
          <h2>학력 및 교육</h2>
          <ResumeEntries items={education} />
        </section>
        <section className="detail-section">
          <h2>자격 및 수상</h2>
          <div className="resume-recognition">
            <section><h3>자격증</h3><ResumeEntries items={certifications} /></section>
            <section><h3>수상</h3><ResumeEntries items={awards} /></section>
          </div>
        </section>
      </div>
    </PortfolioPage>
  )
}

export function SkillsPage() {
  return (
    <PortfolioPage title="기술 스택" description={
      <>교육 과정과 개인·팀 프로젝트를 통해 익히고 적용해 본 기술입니다.<br />
        상세 기술은 <a className="inline-link" href="#/learning">학습</a> 및 <a className="inline-link" href="#/projects">프로젝트</a> 메뉴에서 확인할 수 있습니다.</>
    }>
      <div className="portfolio-sections">
        {skillGroups.map(({ title, items }) => (
          <section className="detail-section skill-section" key={title}>
            <h2>{title}</h2>
            <SkillsList skills={items} />
          </section>
        ))}
      </div>
    </PortfolioPage>
  )
}

export function LearningPage() {
  return (
    <PortfolioPage title="학습">
      <EntryList entries={learningEntries} section="learning" className="catalog-projects" />
    </PortfolioPage>
  )
}

export function ProjectsPage() {
  return (
    <PortfolioPage title="프로젝트">
      <EntryList entries={projects} section="projects" className="catalog-projects" />
    </PortfolioPage>
  )
}
