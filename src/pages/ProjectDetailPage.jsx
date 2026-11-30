import { Icon } from '../components/Icon'

function DetailSection({ title, children }) {
  return (
    <section className="detail-section">
      <h3>{title}</h3>
      <div>{children}</div>
    </section>
  )
}

function DetailList({ items }) {
  return <ul className="detail-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

export function EntryDetails({ entry, isLearning }) {
  const facts = [
    ['소속 및 과정', entry.institution], ['진행 기간', entry.period],
    ['참여 인원', entry.team], ['담당 역할', entry.role, 'project-role'],
  ].filter(([, value]) => value)
  const links = entry.links ?? (entry.url ? [{ label: 'GitHub 저장소', url: entry.url, icon: 'github' }] : [])
  return (
    <div className="entry-detail">
      <p className="entry-overview">{entry.overview ?? entry.description}</p>
      {facts.length > 0 && (
        <dl className="project-facts">
          {facts.map(([label, value, className]) => (
            <div key={label} className={className}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      )}
      <DetailSection title="기술 스택">
        <ul className="tags detail-tags">{entry.stack.map((item) => <li key={item}>{item}</li>)}</ul>
      </DetailSection>
      {(entry.implementation ?? entry.notes)?.length > 0 && (
        <DetailSection title={isLearning ? '실습 내용' : '주요 구현'}>
          <DetailList items={entry.implementation ?? entry.notes} />
        </DetailSection>
      )}
      {entry.troubleshooting?.length > 0 && <DetailSection title="문제 해결"><DetailList items={entry.troubleshooting} /></DetailSection>}
      {entry.features?.length > 0 && <DetailSection title="주요 기능"><DetailList items={entry.features} /></DetailSection>}
      {entry.architecture && <DetailSection title="설계"><p>{entry.architecture}</p></DetailSection>}
      {entry.learnings?.length > 0 && <DetailSection title="배운 점"><DetailList items={entry.learnings} /></DetailSection>}
      {entry.nextSteps && <DetailSection title="남은 작업"><p>{entry.nextSteps}</p></DetailSection>}
      {entry.image && (
        <DetailSection title={isLearning ? '산출물' : '프로젝트 이미지'}>
          {[entry.image, ...(entry.gallery ?? [])].map(({ src, alt, caption }) => (
            <figure key={src}>
              <img className="detail-image" src={src} alt={alt} loading="lazy" decoding="async" />
              {caption && <figcaption>{caption}</figcaption>}
            </figure>
          ))}
        </DetailSection>
      )}
      {links.length > 0 && (
        <DetailSection title="관련 링크">
          <div className="actions">
            {links.map(({ label, url, icon }) => (
              <a className="button button-secondary" key={url} href={url}><Icon name={icon || 'external'} size={19} /> {label}</a>
            ))}
          </div>
        </DetailSection>
      )}
    </div>
  )
}
