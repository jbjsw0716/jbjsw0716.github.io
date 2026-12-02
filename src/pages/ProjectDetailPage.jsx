import { useId } from 'react'
import { CatalogResources } from '../components/CatalogParts'
import { entryFigures } from '../data/entryFigures'
import { learningCases } from '../data/learningCases'
import { projectCases } from '../data/projectCases'

function DetailSection({ title, children, headingId }) {
  return (
    <section className="detail-section">
      <h3 id={headingId} tabIndex={headingId ? -1 : undefined}>{title}</h3>
      <div>{children}</div>
    </section>
  )
}

function Figures({ figures, cover }) {
  const images = [...(cover ? [cover] : []), ...(figures ?? []).map((key) => entryFigures[key])]
  if (images.length === 0) return null

  return (
    <div className="entry-figures">
      {images.map(({ src, alt, caption, zoom }) => (
        <figure key={src}>
          <img className="detail-image" src={src} alt={alt} loading="lazy" decoding="async" />
          <figcaption>
            <span>{caption}</span>
            {zoom && <a className="inline-link" href={src} target="_blank" rel="noreferrer" aria-label={`${caption} 크게 보기 (새 탭)`}>크게 보기</a>}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

function CodeExcerpt({ code }) {
  return (
    <details className="case-code">
      <summary><span>핵심 코드</span><span className="case-file">{code.file}</span></summary>
      <pre><code>{code.text}</code></pre>
      {code.url && <a className="inline-link" href={code.url} target="_blank" rel="noreferrer">원본 파일 보기 (새 탭)</a>}
    </details>
  )
}

function CaseSummary({ summary, workHeadingId }) {
  const summaryHeadingId = useId()

  function goToWork() {
    const heading = document.getElementById(workHeadingId)
    heading?.focus({ preventScroll: true })
    heading?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }

  return (
    <section className="case-summary" aria-labelledby={summaryHeadingId}>
      <p className="case-summary-label">핵심 요약</p>
      <h3 id={summaryHeadingId}>{summary.title}</h3>
      <dl className="case-summary-rows">
        {summary.rows.map(([label, text]) => (
          <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
        ))}
      </dl>
      <details className="case-summary-evidence">
        <summary>근거 보기</summary>
        <p>{summary.evidence}</p>
        <button className="case-summary-jump inline-link" type="button" onClick={goToWork}>구현 내용으로 이동</button>
      </details>
    </section>
  )
}

function CaseDetails({ item, image, isLearning, role, workHeadingId }) {
  const { intent, design, work, issue, reflection } = item
  return (
    <>
      <DetailSection title="기획 의도"><p>{intent}</p></DetailSection>
      {design && (
        <DetailSection title={design.kind}>
          <p>{design.text}</p>
          <Figures figures={design.figures} cover={design.cover ? { ...image, zoom: true } : undefined} />
        </DetailSection>
      )}
      <DetailSection title={work.label ?? (isLearning ? '실습 구현' : '담당 기능')} headingId={workHeadingId}>
        <h4>{work.title}</h4>
        {role && <p className="case-role"><strong>담당 범위</strong> {role}</p>}
        <p>{work.text}</p>
        {work.notes?.length > 0 && (
          <ul className="detail-list">{work.notes.map((note) => <li key={note}>{note}</li>)}</ul>
        )}
        <Figures figures={work.figures} cover={work.cover ? image : undefined} />
        {work.code && <CodeExcerpt code={work.code} />}
      </DetailSection>
      {issue && (
        <DetailSection title={issue.kind ?? '트러블슈팅'}>
          <h4>{issue.title}</h4>
          <dl className="case-steps">
            {[['문제', issue.problem], ['원인', issue.cause], ['해결', issue.solution], ['결과', issue.result]].map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <Figures figures={issue.figures} />
        </DetailSection>
      )}
      {reflection && (
        <DetailSection title="회고">
          <dl className="case-steps">
            {reflection.verification && <div><dt>팀 검증</dt><dd>{reflection.verification}</dd></div>}
          <div><dt>아쉬운 점</dt><dd>{reflection.limitation}</dd></div>
            <div><dt>개선 계획</dt><dd>{reflection.next}</dd></div>
          </dl>
        </DetailSection>
      )}
    </>
  )
}

export function EntryDetails({ entry, isLearning }) {
  const workHeadingId = useId()
  const item = (isLearning ? learningCases : projectCases)[entry.id]
  const role = item?.role ?? entry.role
  const facts = [
    ['주제', item?.topic, 'project-fact-wide'],
    ['소속 및 과정', entry.institution], ['진행 기간', entry.period],
    ['참여 인원', item?.team ?? entry.team], ['담당 역할', item?.summary ? undefined : role, 'project-fact-wide'],
  ].filter(([, value]) => value)
  const hasLinks = entry.links?.some(({ url }) => url) ?? Boolean(entry.url)

  return (
    <div className="entry-detail">
      <p className="entry-overview">{entry.description}</p>
      {item?.summary && <CaseSummary summary={item.summary} workHeadingId={workHeadingId} />}
      {facts.length > 0 && (
        <DetailSection title="개요">
          <dl className="project-facts">
            {facts.map(([label, value, className]) => (
              <div key={label} className={className}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </DetailSection>
      )}
      <DetailSection title="기술 스택">
        <ul className="tags detail-tags">{entry.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
      </DetailSection>
      {item ? <CaseDetails item={item} image={entry.image} isLearning={isLearning}
        role={item.summary ? role : undefined} workHeadingId={item.summary ? workHeadingId : undefined} /> : (
        entry.image && <DetailSection title="대표 이미지"><Figures cover={entry.image} /></DetailSection>
      )}
      {entry.features?.length > 0 && (
        <DetailSection title="서비스 범위">
          <ul className="detail-list">{entry.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </DetailSection>
      )}
      {entry.awards?.length > 0 && (
        <DetailSection title="수상">
          <ul className="detail-list">
            {entry.awards.map(({ name, period }) => <li key={name}>{name} ({period})</li>)}
          </ul>
        </DetailSection>
      )}
      {hasLinks && (
        <DetailSection title="관련 링크">
          <div className="actions"><CatalogResources entry={entry} detail /></div>
        </DetailSection>
      )}
    </div>
  )
}
