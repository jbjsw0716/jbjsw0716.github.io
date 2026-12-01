import { Award, BookOpen, BriefcaseBusiness, GraduationCap, Layers3, ScrollText, Trophy } from 'lucide-react'
import { CatalogHero } from '../components/CatalogParts'
import { awards, career, certifications, education } from '../data/profile'
import heroImage from '../assets/images/hero-still-life.webp'
import '../styles/about.css'

function ResumeSection({ id, icon: Glyph, title, description, summary, children }) {
  return (
    <section className="about-band" aria-labelledby={id}>
      <div className="wrap about-layout">
        <div className="about-section-heading">
          <div className="about-section-title">
            <span className="about-section-icon"><Glyph size={28} aria-hidden="true" /></span>
            <h2 id={id}>{title}</h2>
          </div>
          <p>{description}</p>
          {summary && <span className="about-date-badge">{summary}</span>}
        </div>
        {children}
      </div>
    </section>
  )
}

function ResumeCard({ icon: Glyph, title, children }) {
  return (
    <section className="about-card catalog-panel">
      <header className="about-card-heading">
        <Glyph size={24} aria-hidden="true" /><h3>{title}</h3>
      </header>
      {children}
    </section>
  )
}

function ResumeTimeline({ entries, heading: Heading }) {
  return (
    <ol className="about-timeline" role="list">
      {entries.map(({ name, period, subject, description, notes }) => {
        const [range, duration] = period?.split(' · ') ?? []
        return (
          <li className="about-timeline-entry" key={name}>
            <div className="about-timeline-date">
              {range && <p>{range}</p>}
              {duration && <span className="about-date-badge">{duration}</span>}
            </div>
            <div className="about-timeline-copy">
              <Heading>{subject ?? name}</Heading>
              {subject && <p className="about-organization">{name}</p>}
              {description && <p>{description}</p>}
              {notes?.length > 0 && <ul className="about-entry-notes">
                {notes.map((note) => <li key={note}>{note}</li>)}
              </ul>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

function RecognitionList({ entries }) {
  return (
    <ul className="about-recognition-list" role="list">
      {entries.map(({ name, period, description }) => (
        <li key={name}>
          <div className="about-recognition-copy">
            <h4>{name}</h4>
            {description && <p>{description}</p>}
          </div>
          {period && <time className="about-date-badge" dateTime={period.replace('.', '-').replace('년', '')}>{period}</time>}
        </li>
      ))}
    </ul>
  )
}

const schools = education.filter(({ kind }) => kind === 'school')
const training = education.filter(({ kind }) => kind === 'training')

export function AboutPage() {
  return (
    <div className="catalog-page about-page">
      <CatalogHero kicker="ABOUT" kickerLang="en" title="이력 및 주요 경험" image={heroImage}
        description="지금까지의 경력, 학습 과정, 취득 자격, 수상 내역을 정리하여 제가 걸어온 성장의 과정을 소개합니다." />
      <ResumeSection id="about-career" icon={BriefcaseBusiness} title="경력 사항" summary="총 2년 2개월"
        description="경력과 업무 경험을 통해 쌓아온 주요 역할과 수행 내용을 소개합니다.">
        <div className="about-card about-career-card catalog-panel"><ResumeTimeline entries={career} heading="h3" /></div>
      </ResumeSection>
      <ResumeSection id="about-education" icon={GraduationCap} title={<>학력 및 <span className="about-keep-phrase">교육·훈련</span></>}
        description="전공 학습과 실무 중심의 교육을 통해 개발 역량을 쌓아온 과정입니다.">
        <div className="about-card-pair">
          <ResumeCard icon={BookOpen} title="학력"><ResumeTimeline entries={schools} heading="h4" /></ResumeCard>
          <ResumeCard icon={Layers3} title="교육·훈련"><ResumeTimeline entries={training} heading="h4" /></ResumeCard>
        </div>
      </ResumeSection>
      <ResumeSection id="about-recognition" icon={Award} title="자격증 및 수상"
        description="취득한 자격과 수상 내역을 통해 학습 성과와 역량을 소개합니다.">
        <div className="about-card-pair">
          <ResumeCard icon={ScrollText} title="자격증"><RecognitionList entries={certifications} /></ResumeCard>
          <ResumeCard icon={Trophy} title="수상"><RecognitionList entries={awards} /></ResumeCard>
        </div>
      </ResumeSection>
    </div>
  )
}
