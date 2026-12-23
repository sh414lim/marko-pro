'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ProjectCase } from '@/data/featured';

const filters = ['전체', 'AI·자동화', '웹·SaaS', '모바일', '연동·결제'] as const;

export default function ProjectArchive({ projects }: { projects: ProjectCase[] }) {
  const [filter, setFilter] = useState<string>('전체');
  const visible = projects.filter((project) => filter === '전체' || project.category === filter);
  return (
    <section className="site-width section-space archive-section" id="archive" aria-labelledby="archive-heading">
      <header className="section-heading">
        <div><p className="eyebrow">MORE WORK</p><h2 id="archive-heading">더 많은 개발 경험</h2></div>
        <p className="section-note">예약·결제·위치·OCR부터 업무 도구까지</p>
      </header>
      <div className="filter-row" role="group" aria-label="프로젝트 분야 선택">
        {filters.map((item) => <button type="button" key={item} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}<span>{item === '전체' ? projects.length : projects.filter((p) => p.category === item).length}</span></button>)}
      </div>
      <p className="sr-only" role="status">{filter} 프로젝트 {visible.length}개</p>
      <div className="archive-list">
        {visible.map((project) => (
          <Link className="archive-item" key={project.id} href={`/work/${project.id}`}>
            <span className="archive-company">{project.company}</span>
            <div><h3>{project.name}</h3><p>{project.subtitle}</p></div>
            <span className="archive-kind">{project.category}</span><span className="archive-arrow" aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
