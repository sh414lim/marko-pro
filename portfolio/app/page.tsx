import Link from 'next/link';
import CaseVisual from '@/components/ui/CaseVisual';
import Resume from '@/components/sections/Resume';
import { featured, githubProfile, resumePdf } from '@/data/featured';
import { projectsByCompany } from '@/data/projects';
import { profile } from '@/data/profile';

export default function Home() {
  const ax = featured[0];
  return (
    <main id="main">
      <section className="site-width hero" id="hero" aria-labelledby="home-heading">
        <div className="hero-copy">
          <p className="eyebrow">Full-stack / AX engineer</p>
          <h1 id="home-heading">{profile.name}</h1>
          <h2>기획부터 운영 배포까지 맡는<br className="desktop-break" /> 풀스택·AX 개발자</h2>
          <p>현장의 요구를 화면·API·데이터 모델로 설계하고, 웹·모바일·서버 구현과 통합 검증까지 연결합니다.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">주요 프로젝트 <span aria-hidden="true">↓</span></a>
            <a className="button button-outline" href={resumePdf} download>이력서 PDF <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <Link className="hero-feature" href={`/work/${ax.id}`}>
          <div className="hero-feature-title"><span>{ax.kind}</span><strong>{ax.name}</strong><span aria-hidden="true">↗</span></div>
          <CaseVisual project={ax} />
        </Link>
      </section>

      <section className="site-width section-space" id="work" aria-labelledby="work-heading">
        <header className="section-heading">
          <div><p className="eyebrow">Selected work</p><h2 id="work-heading">대표 프로젝트</h2></div>
        </header>
        <div className="work-grid">
          {featured.map((project) => (
            <article className="work-card" key={project.id}>
              <Link href={`/work/${project.id}`} className="work-card-link">
                <CaseVisual project={project} />
                <div className="work-card-text">
                  <p className="eyebrow">{project.kind}</p>
                  <div className="work-card-title"><h3>{project.name}</h3><span aria-hidden="true">↗</span></div>
                  <p>{project.subtitle}</p>
                  <ul className="tags" aria-label="사용 기술">{project.tech.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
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
