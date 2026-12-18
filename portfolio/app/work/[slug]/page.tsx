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
            <p className="eyebrow">{project.company} · {project.kind}</p>
            <h1>{project.name}</h1>
            <p>{project.summary}</p>
          </header>
          <dl className="case-overview">
            <div><dt>문제</dt><dd>{project.problem}</dd></div>
            <div><dt>담당 범위</dt><dd>{project.role}</dd></div>
            <div><dt>검증 결과</dt><dd>{project.outcome}</dd></div>
          </dl>
          <CaseVisual project={project} detail />
          <div className="case-copy">
            <section>
              <h2>아키텍처와 구현</h2><p>{project.architecture}</p>
              {project.image && (
                <ol className="case-flow" aria-label="구성 흐름">
                  {project.flow.map((step) => <li key={step}>{step}</li>)}
                </ol>
              )}
              <ul className="tags" aria-label="사용 기술">{project.tech.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section>
              <h2>검증 및 결과</h2>
              <ul className="check-list">{project.checks.map(({ title, description }) => (
                <li key={title}><strong>{title}</strong><p>{description}</p></li>
              ))}</ul>
            </section>
            {project.link && (
              <section>
                <h2>시연 및 공개 자료</h2>
                <a className="button button-primary" href={project.link.href}>{project.link.label} <span aria-hidden="true">↗</span></a>
              </section>
            )}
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
