import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CaseVisual from '@/components/ui/CaseVisual';
import { allProjects } from '@/data/case-studies';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allProjects.map(({ id }) => ({ slug: id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find(({ id }) => id === slug);
  return project ? { title: project.name, description: project.summary, alternates: { canonical: `/work/${project.id}` } } : {};
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const index = allProjects.findIndex(({ id }) => id === slug);
  if (index === -1) notFound();
  const project = allProjects[index];
  const next = allProjects[(index + 1) % allProjects.length];
  return (
    <main className="site-width case-page" id="main">
      <Link className="back-link" href="/#work">← 프로젝트 목록</Link>
      <article>
        <header className="case-header">
          <p className="eyebrow">{project.company} · {project.kind}</p>
          <h1>{project.name}</h1><p>{project.summary}</p>
        </header>
        <dl className="case-overview">
          <div><dt>해결할 문제</dt><dd>{project.problem}</dd></div>
          <div><dt>담당한 일</dt><dd>{project.role}</dd></div>
          <div><dt>핵심 결과</dt><dd>{project.outcome}</dd></div>
        </dl>
        <CaseVisual project={project} detail />
        <div className="case-body">
          <div className="case-copy">
            <section><h2>아키텍처와 구현</h2><p>{project.architecture}</p></section>
            {Boolean(project.decisions?.length) && <section><h2>구조를 결정한 이유</h2><ol className="decision-list">{project.decisions?.map(({ title, description }) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol></section>}
            <section><h2>{project.decisions?.length ? '검증과 결과' : '구현한 내용'}</h2><ul className="check-list">{project.checks.map(({ title, description }) => <li key={title}><strong>{title}</strong><p>{description}</p></li>)}</ul></section>
            {project.scope && <div className="case-scope"><p>{project.scope}</p></div>}
            {(project.link || project.code) && <div className="case-links">{project.link && <a className="button button-primary" href={project.link.href}>{project.link.label}<span aria-hidden="true">↗</span></a>}{project.code && <a className="button button-outline" href={project.code.href}>{project.code.label}<span aria-hidden="true">↗</span></a>}</div>}
          </div>
          <aside className="case-sidebar"><h2>사용한 기술</h2><ul className="tags">{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul><Link className="button button-outline" href="/#about">회사 경력 보기 <span aria-hidden="true">↗</span></Link></aside>
        </div>
      </article>
      <Link className="next-case" href={`/work/${next.id}`}><div><p>다음 프로젝트</p><strong>{next.name}</strong></div><span aria-hidden="true">↗</span></Link>
    </main>
  );
}
