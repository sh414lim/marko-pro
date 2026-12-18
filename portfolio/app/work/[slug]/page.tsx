import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CaseVisual from '@/components/ui/CaseVisual';
import { featured } from '@/data/featured';
import { projects } from '@/data/projects';

type Params = { params: Promise<{ slug: string }> };
const archive = projects.filter(({ id }) => !featured.some((project) => project.id === id));

export function generateStaticParams() {
  return [...featured, ...archive].map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = featured.find(({ id }) => id === slug);
  const previous = archive.find(({ id }) => id === slug);
  if (project) return { title: project.name, description: project.summary };
  if (previous) return { title: previous.name, description: previous.nameKo };
  return {};
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = featured.find(({ id }) => id === slug);
  const previous = archive.find(({ id }) => id === slug);
  if (!project && !previous) notFound();

  return (
    <main className="site-width case-page" id="main">
      <Link className="back-link" href="/#work">‹ 프로젝트 목록</Link>
      {project ? (
        <article>
          <header className="case-header">
            <p className="eyebrow">{project.kind}</p>
            <h1>{project.name}</h1>
            <p>{project.summary}</p>
          </header>
          <CaseVisual project={project} detail />
          <div className="case-copy">
            <section><h2>해결할 문제와 역할</h2><p>{project.role}</p></section>
            <section>
              <h2>아키텍처와 구현</h2><p>{project.architecture}</p>
              <ul className="tags" aria-label="사용 기술">{project.tech.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section>
              <h2>검증 및 결과</h2>
              <ul className="check-list">{project.checks.map(({ title, description }) => (
                <li key={title}><strong>{title}</strong><p>{description}</p></li>
              ))}</ul>
            </section>
            {project.link && <a className="button button-primary" href={project.link.href}>{project.link.label} <span aria-hidden="true">↗</span></a>}
          </div>
        </article>
      ) : previous && (
        <article>
          <header className="case-header">
            <p className="eyebrow">{previous.company}</p>
            <h1>{previous.name}</h1><p>{previous.nameKo}</p>
          </header>
          <div className="case-copy">
            <section><h2>역할</h2><p>{previous.role}</p></section>
            <section><h2>주요 구현</h2><ul className="case-bullets">{previous.bullets.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section><h2>사용 기술</h2><ul className="tags">{previous.tech.map((item) => <li key={item}>{item}</li>)}</ul></section>
          </div>
        </article>
      )}
    </main>
  );
}
