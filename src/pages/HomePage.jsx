import { useState } from 'react'
import heroScene from '../assets/images/hero-developer-workspace.webp'
import { Icon } from '../components/Icon'
import { ContactLinks } from '../components/Layout'
import { Modal } from '../components/Modal'
import { EntryList, SkillsList } from '../components/PortfolioLists'
import { learningEntries } from '../data/learning'
import { profile, strengths } from '../data/profile'
import { projects } from '../data/projects'
import { skills } from '../data/skills'

function SectionLead({ id, title, link, children }) {
  return (
    <div className="section-lead">
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
      {link && <a className="text-link" href={link.href}>{link.label} <Icon name="arrowRight" size={16} /></a>}
    </div>
  )
}

function Hero() {
  const [contactOpen, setContactOpen] = useState(false)
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <picture className="hero-scene" aria-hidden="true">
        <source media="(min-width: 768px)" srcSet={heroScene} />
        <img width="1200" height="800" alt="" />
      </picture>
      <div className="wrap hero-inner">
        <img className="portrait" src={profile.portrait.src} alt={profile.portrait.alt} width="255" height="320" fetchPriority="high" />
        <div className="hero-content">
          <ul className="role-tags" aria-label="지원 분야">
            {profile.roleTags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <h1 id="hero-heading">{profile.headline.map((line) => <span key={line}>{line}</span>)}</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="actions">
            <a className="button button-primary" href="#/projects">프로젝트 보기 <Icon name="arrowRight" size={21} /></a>
            <a className="button button-secondary" href="#/learning">학습 보기 <Icon name="arrowRight" size={18} /></a>
            <button className="button button-secondary" type="button" aria-haspopup="dialog" onClick={() => setContactOpen(true)}><Icon name="mail" size={19} /> 연락하기</button>
          </div>
        </div>
      </div>
      {contactOpen && <Modal title="연락처" compact onClose={() => setContactOpen(false)}><ContactLinks /></Modal>}
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <Hero />
      <section className="band strengths-band" aria-labelledby="strengths-heading">
        <div className="wrap band-grid">
          <SectionLead id="strengths-heading" title={<span lang="en">Why Me?</span>} />
          <ul className="strengths-grid">
            {strengths.map(({ icon, title, description }) => (
              <li key={title}>
                <Icon name={icon} size={32} />
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="band skills-band" aria-labelledby="skills-heading">
        <div className="wrap band-grid">
          <SectionLead id="skills-heading" title="기술 스택" link={{ href: '#/skills', label: '기술 스택 전체 보기' }}>
            학습과 프로젝트에 사용한 주요 기술입니다.
          </SectionLead>
          <SkillsList skills={skills} />
        </div>
      </section>
      <section className="band learning-band" aria-labelledby="learning-heading">
        <div className="wrap band-grid">
          <SectionLead id="learning-heading" title="학습" link={{ href: '#/learning', label: '학습 전체 보기' }} />
          <EntryList entries={learningEntries.slice(0, 2)} section="learning" heading="h3" />
        </div>
      </section>
      <section className="band projects-band" aria-labelledby="projects-heading">
        <div className="wrap band-grid">
          <SectionLead id="projects-heading" title="프로젝트" link={{ href: '#/projects', label: '프로젝트 전체 보기' }}>
            설계와 구현에 참여한 대표 프로젝트입니다.
          </SectionLead>
          <EntryList entries={projects.slice(0, 2)} section="projects" heading="h3" />
        </div>
      </section>
    </>
  )
}
