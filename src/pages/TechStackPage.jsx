import { Icon } from '../components/Icon'
import { techCategories } from '../data/techStack'
import workspace from '../assets/tech/workspace-hero.webp'
import '../styles/tech-stack.css'

function TechHero() {
  return (
    <section className="tech-hero" aria-labelledby="tech-title">
      <img className="tech-hero-photo" src={workspace} alt="" width="1680" height="507" fetchPriority="high" />
      <div className="wrap tech-hero-copy">
        <p className="page-hero-kicker tech-kicker" lang="en">TECH STACK</p>
        <h1 id="tech-title" className="page-hero-title">보유 기술</h1>
        <p className="page-hero-description tech-intro">
          Java 기반의 백엔드 개발부터 프론트엔드, 인프라, 협업 도구까지 프로젝트 개발과 운영에 활용한 주요 기술을 소개합니다.
        </p>
      </div>
    </section>
  )
}

function TechList({ items, label, nested = false }) {
  return (
    <ul className={nested ? 'tech-list tech-sublist' : 'tech-list'} aria-label={label} role="list">
      {items.map(({ name, image, icon: Glyph, description, children: subItems }) => (
        <li className={subItems ? 'tech-item tech-item-with-children' : 'tech-item'} key={name}>
          <div className="tech-item-main">
            {image ? <img className="tech-logo" src={image} alt="" width="38" height="38" decoding="async" /> :
              <Glyph className="tech-logo tech-symbol" aria-hidden="true" size={38} strokeWidth={1.6} />}
            <div className="tech-item-copy">
              <span className="tech-name">{name}</span>
              {description && <small>{description}</small>}
            </div>
          </div>
          {subItems && <TechList items={subItems} label="Linux 배포판" nested />}
        </li>
      ))}
    </ul>
  )
}

function TechCategory({ category }) {
  const { id, title, description, items, groups, icon: CategoryIcon } = category
  return (
    <section className={`tech-category tech-category-${id}`} aria-labelledby={`tech-${id}`}>
      <div className="tech-category-bar">
        <CategoryIcon size={27} strokeWidth={1.75} aria-hidden="true" />
        <h3 id={`tech-${id}`}>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="tech-category-content">
        {groups ? groups.map(({ label, items }) => (
          <div className="tech-db-group" key={label}>
            <h4>{label}</h4>
            <TechList items={items} label={label} />
          </div>
        )) : <TechList items={items} />}
      </div>
    </section>
  )
}

export function TechStackPage() {
  return (
    <div className="tech-stack-page">
      <TechHero />
      <section className="wrap tech-environment" aria-labelledby="tech-environment">
        <div className="tech-environment-heading">
          <Icon name="layers" size={35} />
          <h2 id="tech-environment">개발 환경</h2>
          <p>프로젝트 개발과 운영에 활용한 주요 기술과 도구입니다.</p>
        </div>
        <div className="tech-categories">
          {techCategories.map((category) => <TechCategory key={category.id} category={category} />)}
        </div>
      </section>
    </div>
  )
}
