import Link from 'next/link';
import { experience, resumePdf, skillGroups } from '@/data/featured';

export default function Resume() {
  return (
    <section className="site-width section-space" id="about" aria-labelledby="resume-heading">
      <header className="section-heading">
        <h2 id="resume-heading">회사 경력</h2>
        <a className="button button-outline" href={resumePdf} download>이력서 PDF <span aria-hidden="true">↓</span></a>
      </header>
      <div className="resume-grid">
        <ol className="resume-main">
          {experience.map(({ company, role, start, end, focus, work }) => (
            <li className="resume-job" key={company}>
              <header>
                <div><h3>{company}</h3><p className="job-role">{role}</p></div>
                <p className="job-period">
                  <time dateTime={start}>{start.replace('-', '.')}</time>
                  {' – '}
                  {end ? <time dateTime={end}>{end.replace('-', '.')}</time> : <strong>재직 중</strong>}
                </p>
              </header>
              <p className="job-focus">{focus}</p>
              <ul className="job-work">
                {work.map(({ name, projectId, description }) => (
                  <li key={name}>
                    {projectId ? <Link href={`/work/${projectId}`}>{name} <span aria-hidden="true">↗</span></Link> : <strong>{name}</strong>}
                    <p>{description}</p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <aside className="resume-aside" id="skills" aria-labelledby="skills-heading">
          <h3 id="skills-heading">핵심 기술</h3>
          <dl>{skillGroups.map(({ label, items }) => (
            <div key={label}><dt>{label}</dt><dd>{items}</dd></div>
          ))}</dl>
        </aside>
      </div>
    </section>
  );
}
