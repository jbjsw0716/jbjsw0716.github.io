import { Icon } from '../components/Icon'
import { entryFigures } from '../data/entryFigures'
import { learningCases } from '../data/learningCases'
import { projectCases } from '../data/projectCases'

function DetailSection({ title, children }) {
  return (
    <section className="detail-section">
      <h3>{title}</h3>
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

function CaseDetails({ item, image, isLearning }) {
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
      <DetailSection title={work.label ?? (isLearning ? '실습 구현' : '담당 기능')}>
        <h4>{work.title}</h4>
        <p>{work.text}</p>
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
            <div><dt>아쉬운 점</dt><dd>{reflection.limitation}</dd></div>
            <div><dt>개선 계획</dt><dd>{reflection.next}</dd></div>
          </dl>
        </DetailSection>
      )}
    </>
  )
}

export function EntryDetails({ entry, isLearning }) {
  const item = (isLearning ? learningCases : projectCases)[entry.id]
  const facts = [
    ['주제', item?.topic, 'project-fact-wide'],
    ['소속 및 과정', entry.institution], ['진행 기간', entry.period],
    ['참여 인원', item?.team ?? entry.team], ['담당 역할', item?.role ?? entry.role, 'project-fact-wide'],
  ].filter(([, value]) => value)
  const links = entry.links ?? (entry.url ? [{ label: 'GitHub 저장소', url: entry.url, icon: 'github' }] : [])

  return (
    <div className="entry-detail">
      <p className="entry-overview">{entry.description}</p>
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
      {item ? <CaseDetails item={item} image={entry.image} isLearning={isLearning} /> : (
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
      {links.length > 0 && (
        <DetailSection title="관련 링크">
          <div className="actions">
            {links.map(({ label, url, icon }) => (
              <a className="button button-secondary" key={url} href={url} target="_blank" rel="noopener noreferrer"><Icon name={icon || 'external'} size={19} /> {label}</a>
            ))}
          </div>
        </DetailSection>
      )}
    </div>
  )
}
