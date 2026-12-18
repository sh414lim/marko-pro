import Image from 'next/image';
import type { ProjectCase } from '@/data/featured';

export default function CaseVisual({ project, detail = false }: { project: ProjectCase; detail?: boolean }) {
  return (
    <figure className={`case-visual visual-${project.id}${detail ? ' visual-detail' : ''}`}>
      {project.image ? (
        <Image
          src={project.image.src}
          width={project.image.width}
          height={project.image.height}
          alt={project.image.alt}
          sizes={detail ? '340px' : '180px'}
        />
      ) : (
        <div className="flow-diagram" aria-label="급여 초안 저장 경로">
          <span>급여 초안 저장 요청</span><i aria-hidden="true">↓</i>
          <span>기존 권한 정책</span><i aria-hidden="true">↓</i>
          <span>기존 저장 함수</span>
        </div>
      )}
      <figcaption>{project.image?.caption ?? '급여 초안 저장 경로 · 설명도'}</figcaption>
    </figure>
  );
}
