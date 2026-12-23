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
        {project.engineering && <section className="product-modules ax-engineering" aria-labelledby="engineering-heading"><p className="eyebrow">AX FULL-STACK OWNERSHIP</p><h2 id="engineering-heading">{project.engineering.title}</h2><p className="product-section-intro">{project.engineering.intro}</p><ol className="ax-request-flow" aria-label="앱·서버·모델 요청과 응답 흐름">{project.flow.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span><strong>{step}</strong></li>)}</ol><div>{project.engineering.areas.map(({ name, description, items }, i) => <article key={name}><span>{String(i + 1).padStart(2, '0')}</span><h3>{name}</h3><p>{description}</p><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div><a className="button button-outline engineering-source" href={project.engineering.code.href}>{project.engineering.code.label}<span aria-hidden="true">↗</span></a></section>}
        {project.lifecycle && <section className="product-lifecycle" aria-labelledby="lifecycle-heading"><p className="eyebrow">END-TO-END OWNERSHIP</p><h2 id="lifecycle-heading">현장 답사부터 제품 운영까지.</h2><ol>{project.lifecycle.map(({ title, description }, i) => <li key={title}><span>{String(i + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p></li>)}</ol></section>}
        {project.modules && <section className="product-modules" aria-labelledby="modules-heading"><p className="eyebrow">PRODUCT CAPABILITIES</p><h2 id="modules-heading">TimeFit 전체 기능</h2><p className="product-section-intro">근태·인사에서 정산·매출·메뉴 원가·재고까지, 매장 업무의 데이터를 연결했습니다.</p><div>{project.modules.map(({ name, description, items }, i) => <article key={name}><span>{String(i + 1).padStart(2, '0')}</span><h3>{name}</h3><p>{description}</p><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div></section>}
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
