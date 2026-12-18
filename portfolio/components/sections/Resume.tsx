import Link from 'next/link';
import { experience, featured, githubProfile, resumePdf, skillGroups } from '@/data/featured';
import { profile } from '@/data/profile';

export default function Resume() {
  return (
    <section className="site-width section-space" id="about" aria-labelledby="resume-heading">
      <header className="section-heading">
        <div><div className="eyebrow">Résumé</div><h2 id="resume-heading">이력서</h2></div>
        <a className="button button-outline" href={resumePdf} download>PDF 다운로드 <span aria-hidden="true">↓</span></a>
      </header>
      <div className="resume-grid">
        <div className="resume-main">
          <h3>전문 요약</h3>
          <p>{profile.intro}</p>
          <h3>경력</h3>
          {experience.map(({ company, role, period, highlights }) => (
            <section className="resume-job" key={company}>
              <header><h4>{company}</h4><span>{period}</span></header>
              <p className="job-role">{role}</p>
              <ul>{highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}
          <h3>학력</h3>
          <p>메이필드호텔전문학교 · 서양조리학과 중퇴<br /><small>2016.03 – 2017.03</small></p>
        </div>
        <aside className="resume-aside" aria-label="기술과 대표 프로젝트">
          <div id="skills">
            <h3>핵심 기술</h3>
            <dl>{skillGroups.map(({ label, items }) => (
              <div key={label}><dt>{label}</dt><dd>{items}</dd></div>
            ))}</dl>
          </div>
          <h3>대표 프로젝트</h3>
          <ul>{featured.map((project) => (
            <li key={project.id}><Link href={`/work/${project.id}`}>{project.name} <span aria-hidden="true">↗</span></Link></li>
          ))}</ul>
          <h3>링크</h3>
          <ul><li><a href={githubProfile}>GitHub <span aria-hidden="true">↗</span></a></li></ul>
        </aside>
      </div>
    </section>
  );
}
