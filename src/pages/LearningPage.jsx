import { useState } from 'react'
import { ArrowRight, BookOpen, CalendarDays, Check, CircleCheck, CodeXml, Database, Flag, Layers3, Lightbulb, ListChecks, NotebookPen, TrendingUp } from 'lucide-react'
import { CatalogDetailLink, CatalogHero, CatalogImage, CatalogLink, CatalogResources, CatalogTags } from '../components/CatalogParts'
import { learningEntries } from '../data/learning'
import { learningCases } from '../data/learningCases'
import heroImage from '../assets/images/learning-journal-hero.webp'
import '../styles/learning.css'

const keywords = [[BookOpen, '실습'], [CodeXml, '프로젝트 기반 학습'], [NotebookPen, '학습 노트'], [TrendingUp, '성장 기록']]
const categories = [
  { id: 'database', title: '데이터베이스', description: 'SQL · 데이터 모델링', icon: Database, includes: (entry) => entry.stack.some((item) => /Oracle|MySQL/.test(item)) },
  { id: 'backend', title: '백엔드', description: 'Spring · Servlet · MyBatis', icon: CodeXml, includes: (entry) => entry.stack.some((item) => /Spring Framework|^Servlet$/.test(item)) },
  { id: 'team', title: '프로젝트', description: '교육 과정의 팀 프로젝트', icon: Layers3, includes: (entry) => entry.type.startsWith('팀 프로젝트') },
  { id: 'problem', title: '문제 해결', description: '설계 검증 · 트러블슈팅', icon: Lightbulb, includes: (entry) => Boolean(learningCases[entry.id]?.issue) },
  { id: 'notes', title: '학습 노트', description: '실습별 구현 기록', icon: BookOpen, includes: (entry) => Boolean(learningCases[entry.id]?.work) },
].map((category) => ({ ...category, entries: learningEntries.filter(category.includes) }))
const teamCategory = categories.find(({ id }) => id === 'team')
const notes = categories.find(({ id }) => id === 'notes').entries
const practiceId = 'learning-practice'
const notesId = 'learning-notes'

function scrollToSection(id) {
  requestAnimationFrame(() => {
    const section = document.getElementById(id)
    section?.querySelector('h2')?.focus({ preventScroll: true })
    section?.scrollIntoView({ block: 'start' })
  })
}

function SectionHeading({ icon: Glyph, title, description, focusable, children }) {
  return (
    <div className="learning-heading">
      <div className="learning-heading-copy">
        <Glyph size={30} aria-hidden="true" />
        <h2 tabIndex={focusable ? -1 : undefined}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  )
}

function JumpButton({ children, onClick, controls, expanded }) {
  return (
    <button type="button" className="learning-jump" onClick={onClick} aria-controls={controls} aria-expanded={expanded}>
      {children}<ArrowRight size={16} aria-hidden="true" />
    </button>
  )
}

function StudyDate({ period }) {
  const end = period?.match(/\b(\d{4})\.(\d{2})\.(\d{2})$/)
  if (!end) return <span className="learning-date" aria-hidden="true"><NotebookPen size={24} /></span>

  const [, year, month, day] = end
  return (
    <time className="learning-date" dateTime={`${year}-${month}-${day}`} aria-label={`${year}년 ${month}월 ${day}일 실습 종료`}>
      <span>{year}</span><strong>{month}.{day}</strong><span>종료</span>
    </time>
  )
}

function RecentLearning({ onShowAll }) {
  return (
    <section className="learning-section">
      <SectionHeading icon={CalendarDays} title="최근 학습 기록">
        <JumpButton onClick={onShowAll} controls={practiceId}>전체 학습 기록 보기</JumpButton>
      </SectionHeading>
      <ul className="learning-recent-grid" role="list">
        {learningEntries.slice(0, 3).map((entry) => (
          <li key={entry.id}>
            <CatalogLink entry={entry} section="learning" className="learning-recent-card catalog-panel">
              <StudyDate period={entry.period} />
              <div className="learning-recent-copy">
                <h3>{entry.title}</h3>
                <p>{entry.description}</p>
                <CatalogTags tags={entry.tags} />
              </div>
              <ArrowRight size={17} className="learning-recent-arrow" aria-hidden="true" />
            </CatalogLink>
          </li>
        ))}
      </ul>
    </section>
  )
}

function LearningCategories({ selected, onSelect }) {
  return (
    <section className="learning-section">
      <SectionHeading icon={Layers3} title="학습 카테고리" description="학습 주제별로 기록을 찾아볼 수 있습니다." />
      <ul className="learning-category-grid" role="list">
        {categories.map(({ id, title, description, icon: Glyph, entries }) => (
          <li key={id}>
            <button type="button" className="learning-category catalog-panel"
              aria-pressed={id === 'notes' ? undefined : selected?.id === id}
              aria-controls={id === 'notes' ? notesId : practiceId} onClick={() => onSelect(id)}>
              <span className="learning-category-icon"><Glyph size={27} aria-hidden="true" /></span>
              <span className="learning-category-copy">
                <strong>{title}</strong><small>{description}</small>
                <span>{entries.length}개 기록 <ArrowRight size={13} aria-hidden="true" /></span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function PracticeCard({ entry }) {
  return (
    <article className="learning-practice-card catalog-panel">
      <CatalogLink entry={entry} section="learning" className="catalog-media"
        aria-label={`${entry.title} 이미지로 상세 보기`}><CatalogImage image={entry.image} /></CatalogLink>
      <div className="learning-practice-copy">
        <div className="catalog-meta"><span>{entry.type}</span>{entry.institution && <span>{entry.institution}</span>}</div>
        <h3><CatalogLink entry={entry} section="learning">{entry.title}</CatalogLink></h3>
        <p>{entry.description}</p>
      </div>
      <div className="learning-practice-footer">
        <CatalogTags tags={entry.tags} />
        <div className="learning-practice-actions">
          <CatalogResources entry={entry} /><CatalogDetailLink entry={entry} section="learning" compact />
        </div>
      </div>
    </article>
  )
}

function Practice({ category, all, onToggleAll, onShowAll }) {
  const entries = category?.entries ?? (all ? learningEntries : learningEntries.slice(0, 2))
  return (
    <section className="learning-section" id={practiceId}>
      <SectionHeading icon={CodeXml} title="주요 실습" description="실습과 프로젝트에서 직접 구현한 결과물입니다." focusable>
        <JumpButton controls="learning-practice-cards" expanded={category ? undefined : all} onClick={category ? onShowAll : onToggleAll}>
          {category ? '필터 해제' : all ? '대표 실습만 보기' : '전체 실습 보기'}
        </JumpButton>
      </SectionHeading>
      {category && <p className="learning-filter-label" role="status">{category.title} · {entries.length}개 기록</p>}
      <ul className="learning-practice-grid" id="learning-practice-cards" role="list">
        {entries.map((entry) => <li key={entry.id}><PracticeCard entry={entry} /></li>)}
      </ul>
    </section>
  )
}

function LearningNotes({ all, onToggle }) {
  if (!notes.length) return null
  return (
    <section className="learning-section learning-notes" id={notesId}>
      <SectionHeading icon={BookOpen} title="학습 노트" description="실습에서 직접 구현한 내용을 모았습니다." focusable>
        {notes.length > 4 && (
          <JumpButton controls="learning-note-list" expanded={all} onClick={onToggle}>
            {all ? '최근 노트만 보기' : '전체 노트 보기'}
          </JumpButton>
        )}
      </SectionHeading>
      <ul className="learning-note-list catalog-panel" id="learning-note-list" role="list">
        {(all ? notes : notes.slice(0, 4)).map((entry) => {
          const { work } = learningCases[entry.id]
          return (
            <li key={entry.id}>
              <CatalogLink entry={entry} section="learning" className="learning-note">
                <span className="learning-note-icon"><NotebookPen size={23} aria-hidden="true" /></span>
                <div><h3>{work.title}</h3><p>{work.text}</p><CatalogTags tags={entry.tags} /></div>
                <ArrowRight size={17} aria-hidden="true" />
              </CatalogLink>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function LearningGrowth() {
  const metrics = [
    [CircleCheck, '학습 기록', learningEntries.length],
    [ListChecks, '팀 프로젝트', teamCategory.entries.length],
    [Layers3, '학습 카테고리', categories.length],
  ]
  const examples = [
    ['데이터 설계', learningCases['cine21-db']?.role],
    ['팀 설계', learningCases['oracle-training']?.role],
    ['웹 구현', learningCases['employee-board']?.role],
  ].filter(([, text]) => text)
  const goals = learningEntries.flatMap(({ id }) => {
    const next = learningCases[id]?.reflection?.next
    return next ? [next] : []
  }).slice(0, 3)

  return (
    <section className="learning-section learning-growth">
      <SectionHeading icon={TrendingUp} title="성장 포인트" description="실습에서 배운 점과 다음에 확인할 내용을 정리했습니다." />
      <dl className="learning-metrics">
        {metrics.map(([Glyph, label, count]) => (
          <div className="catalog-panel" key={label}>
            <dt><Glyph size={18} aria-hidden="true" />{label}</dt><dd>{count}<span>개</span></dd>
          </div>
        ))}
      </dl>
      {examples.length > 0 && (
        <div className="learning-growth-card catalog-panel">
          <h3><CircleCheck size={19} aria-hidden="true" />성장 요약</h3>
          <ul role="list">{examples.map(([label, text]) => <li key={label}><Check size={16} aria-hidden="true" /><span><strong>{label}</strong> {text}</span></li>)}</ul>
        </div>
      )}
      {goals.length > 0 && (
        <div className="learning-growth-card learning-goals catalog-panel">
          <h3><Flag size={19} aria-hidden="true" />다음 학습 목표</h3>
          <ul>{goals.map((goal) => <li key={goal}>{goal}</li>)}</ul>
        </div>
      )}
    </section>
  )
}

export function LearningPage() {
  const [category, setCategory] = useState(null)
  const [showAllPractice, setShowAllPractice] = useState(false)
  const [showAllNotes, setShowAllNotes] = useState(false)
  const showAllPracticeRecords = () => {
    setCategory(null)
    setShowAllPractice(true)
    scrollToSection(practiceId)
  }
  const selectCategory = (id) => {
    if (id === 'notes') {
      setShowAllNotes(true)
      scrollToSection(notesId)
      return
    }
    setCategory(categories.find((item) => item.id === id))
    scrollToSection(practiceId)
  }

  return (
    <div className="catalog-page learning-page">
      <CatalogHero title="학습" kicker="LEARNING ARCHIVE" kickerLang="en" image={heroImage} keywords={keywords}
        description="실습과 팀 프로젝트에서 설계하고 구현한 과정을 기록했습니다. 실습별로 사용한 기술과 확인한 결과를 볼 수 있습니다." />
      <div className="wrap learning-body">
        <RecentLearning onShowAll={showAllPracticeRecords} />
        <LearningCategories selected={category} onSelect={selectCategory} />
        <Practice category={category} all={showAllPractice} onShowAll={showAllPracticeRecords}
          onToggleAll={() => setShowAllPractice((visible) => !visible)} />
        <div className="learning-bottom">
          <LearningNotes all={showAllNotes} onToggle={() => setShowAllNotes((visible) => !visible)} />
          <LearningGrowth />
        </div>
      </div>
    </div>
  )
}
