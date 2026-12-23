import Link from 'next/link';
import { experience, resumePdf, education } from '@/data/featured';
import { profile } from '@/data/profile';

export default function Resume() {
  return (
    <section className="site-width section-space" id="about" aria-labelledby="resume-heading">
      <header className="section-heading">
        <div><p className="eyebrow">EXPERIENCE</p><h2 id="resume-heading">쌓아온 경험과 담당한 일.</h2></div>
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
        <aside className="resume-aside" aria-labelledby="profile-heading">
          <p className="eyebrow">PROFILE</p><h3 id="profile-heading">{profile.name}<span>{profile.nameEn}</span></h3>
          <p className="aside-intro">{profile.intro}</p>
          <dl><div><dt>지금 하고 있는 일</dt><dd>레오핏테크<br />풀스택·AX 개발자</dd></div><div><dt>학력</dt><dd>{education.school}<br />{education.major}<small>{education.period}</small></dd></div></dl>
          <a className="aside-contact" href={`mailto:${profile.email}`}>이메일로 연락하기 <span aria-hidden="true">↗</span></a>
        </aside>
      </div>
    </section>
  );
}
