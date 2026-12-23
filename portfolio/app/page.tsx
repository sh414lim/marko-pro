import Link from 'next/link';
import CaseVisual from '@/components/ui/CaseVisual';
import Resume from '@/components/sections/Resume';
import ProjectArchive from '@/components/sections/ProjectArchive';
import { featured, githubProfile, resumePdf, skillGroups } from '@/data/featured';
import { archiveProjects } from '@/data/case-studies';
import { profile } from '@/data/profile';

export default function Home() {
  return (
    <main id="main">
      <section className="site-width hero" id="hero" aria-labelledby="home-heading">
        <div className="hero-copy">
          <p className="hero-identity">{profile.name}<span>FULL-STACK & APPLIED AI ENGINEER</span></p>
          <h1 id="home-heading">현장의 문제를,<br /><span>작동하는 제품으로.</span></h1>
          <p className="hero-intro">웹·모바일부터 GPT SDK·AX 서버·통신까지 직접 개발합니다.<br className="desktop-break" /> 서버 구축·실행과 데이터 저장, 검증·배포까지 연결합니다.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">프로젝트 살펴보기 <span aria-hidden="true">↘</span></a>
            <a className="button button-outline" href={resumePdf} download>이력서 PDF <span aria-hidden="true">↓</span></a>
          </div>
          <p className="hero-current"><span aria-hidden="true" />레오핏테크 · 풀스택·AX 개발자<span className="hero-since">2024.12 — 현재</span></p>
        </div>
        <aside className="hero-proof" aria-labelledby="proof-heading">
          <div className="proof-heading"><p className="eyebrow">FROM BUILD TO PROOF</p><span>01 — 03</span></div>
          <h2 id="proof-heading">구현한 뒤,<br />동작으로 확인합니다.</h2>
          <Link className="proof-item" href="/work/timefit-ax"><span className="proof-number">01</span><div><strong>앱·GPT SDK·서버 구축·통신 개발</strong><p>TimeFit AX · Flutter · Python · Docker</p></div><span aria-hidden="true">↗</span></Link>
          <Link className="proof-item" href="/work/timefit-web"><span className="proof-number">02</span><div><strong>현장에서 시작한 매장 운영 SaaS</strong><p>TimeFit · 기획·설계·전체 기능 개발</p></div><span aria-hidden="true">↗</span></Link>
          <Link className="proof-item" href="/work/devgym"><span className="proof-number">03</span><div><strong>현장에서 사용하는 웹과 앱</strong><p>DevGym Manager · Google Play 공개</p></div><span aria-hidden="true">↗</span></Link>
          <p className="proof-footer">제품 기획 / 앱·서버 / GPT SDK / 서버 구축·배포</p>
        </aside>
      </section>

      <section className="site-width section-space" id="work" aria-labelledby="work-heading">
        <header className="section-heading">
          <div><p className="eyebrow">SELECTED WORK</p><h2 id="work-heading">만들고, 연결하고, 검증한 일.</h2></div>
          <a className="text-link" href="#archive">전체 개발 경험 <span aria-hidden="true">↘</span></a>
        </header>
        <div className="work-grid">
          {featured.map((project) => (
            <article className="work-card" key={project.id}>
              <Link href={`/work/${project.id}`} className="work-card-link">
                <div className="work-card-text">
                  <p className="project-status"><span aria-hidden="true" />{project.kind}</p>
                  <h3>{project.name}</h3>
                  <p className="work-description">{project.subtitle}</p>
                  <ul className="card-tech" aria-label="주요 기술">{project.tech.slice(0, 3).map((tech) => <li key={tech}>{tech}</li>)}</ul>
                  <span className="work-card-cta">설계와 구현 보기 <span aria-hidden="true">↗</span></span>
                </div>
                <CaseVisual project={project} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="site-width approach section-space" aria-labelledby="approach-heading">
        <div><p className="eyebrow">HOW I WORK</p><h2 id="approach-heading">업무 흐름에서<br />제품의 구조를 찾습니다.</h2></div>
        <ol>
          <li><span>01 / DEFINE</span><h3>현장의 업무를 이해하고</h3><p>사용자 역할과 운영 정책을 화면·API·데이터 요구사항으로 구체화합니다.</p></li>
          <li><span>02 / CONNECT</span><h3>앱과 서버를 직접 구현하고</h3><p>GPT SDK·통신·저장을 연결하고 자체 서버 구축과 실행 환경까지 구성합니다.</p></li>
          <li><span>03 / VERIFY</span><h3>실제 동작을 확인합니다</h3><p>요청·응답, 저장·복원과 회귀 테스트를 확인하고 검증한 범위로 설명합니다.</p></li>
        </ol>
      </section>
      <Resume />
      <section className="site-width section-space" id="skills" aria-labelledby="skills-heading">
        <header className="section-heading"><div><p className="eyebrow">TECHNOLOGY IN PRACTICE</p><h2 id="skills-heading">기술은 사용한 맥락과 함께.</h2></div></header>
        <div className="skill-evidence">{skillGroups.map(({ label, items, projectId, evidence }) => <Link href={`/work/${projectId}`} key={label}><h3>{label}</h3><div><p>{items}</p><span>{evidence}</span></div><span aria-hidden="true">↗</span></Link>)}</div>
      </section>
      <ProjectArchive projects={archiveProjects} />
      <footer className="site-width contact" id="contact">
        <div className="contact-copy"><p className="eyebrow">LET’S BUILD SOMETHING USEFUL</p><h2>함께 만들 제품이 있다면.</h2><p>웹·모바일·AI 연동과 운영 문제를 이야기해 주세요.</p></div>
        <div className="contact-links"><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<span aria-hidden="true">↗</span></a><div><a href={githubProfile}>GitHub ↗</a><a href={resumePdf} download>이력서 PDF ↓</a></div></div>
        <p className="footer-credit">© 2026 {profile.name} · Sung Hwan Lim</p>
      </footer>
    </main>
  );
}
