import Link from 'next/link';
import CaseVisual from '@/components/ui/CaseVisual';
import Resume from '@/components/sections/Resume';
import { featured, githubProfile, resumePdf } from '@/data/featured';
import { projectsByCompany } from '@/data/projects';
import { profile } from '@/data/profile';

export default function Home() {
  return (
    <main id="main">
      <section className="site-width hero" id="hero" aria-labelledby="home-heading">
        <div className="hero-copy">
          <h1 id="home-heading">{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">업무 흐름과 데이터 모델을 설계하고, 웹·앱·서버 구현부터 통합 검증과 배포까지 맡습니다.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">대표 프로젝트 <span aria-hidden="true">↓</span></a>
            <a className="button button-outline" href={resumePdf} download>이력서 PDF <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero-proof">
          <h2>프로젝트 하이라이트</h2>
          <ul>
            {featured.map((project) => (
              <li key={project.id}>
                <Link href={`/work/${project.id}`}>
                  <strong>{project.name}</strong>
                  <span>{project.outcome}</span>
                  <span className="arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-width section-space" id="work" aria-labelledby="work-heading">
        <header className="section-heading">
          <h2 id="work-heading">대표 프로젝트</h2>
        </header>
        <div className="work-grid">
          {featured.map((project) => (
            <article className="work-card" key={project.id}>
              <Link href={`/work/${project.id}`} className="work-card-link">
                <div className="work-card-text">
                  <p className="eyebrow">{project.kind}</p>
                  <h3>{project.name}</h3>
                  <p className="work-description">{project.subtitle}</p>
                  <span className="work-card-cta">사례 보기 <span aria-hidden="true">↗</span></span>
                </div>
                <CaseVisual project={project} />
              </Link>
            </article>
          ))}
        </div>
        <details className="project-archive">
          <summary>다른 프로젝트 보기</summary>
          <div className="archive-grid">
            {projectsByCompany.map(({ company, projects }) => (
              <section key={company}>
                <h3>{company}</h3>
                <ul>{projects.filter(({ id }) => !featured.some((item) => item.id === id)).map(({ id, name, nameKo }) => (
                  <li key={id}><Link href={`/work/${id}`}><strong>{name}</strong><span>{nameKo}</span></Link></li>
                ))}</ul>
              </section>
            ))}
          </div>
        </details>
      </section>

      <Resume />
      <footer className="site-width contact" id="contact">
        <h2>연락처</h2>
        <div><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={githubProfile}>GitHub <span aria-hidden="true">↗</span></a></div>
      </footer>
    </main>
  );
}
