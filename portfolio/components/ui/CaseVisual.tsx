import Image from 'next/image';
import type { ProjectCase } from '@/data/featured';

export default function CaseVisual({ project, detail = false }: { project: ProjectCase; detail?: boolean }) {
  const screenshot = project.image && (
    <Image
      src={project.image.src}
      width={project.image.width}
      height={project.image.height}
      alt={project.image.alt}
      sizes={detail ? '(max-width: 620px) 200px, 260px' : '170px'}
    />
  );

  return (
    <figure className={`case-visual visual-${project.id}${detail ? ' visual-detail' : ''}`}>
      {project.image ? (
        <div className="screenshot-frame">{screenshot}</div>
      ) : (
        <ol className="flow-diagram" aria-label={`${project.name} 구성 흐름`}>
          {project.flow.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}
        </ol>
      )}
      <figcaption>{project.image?.caption ?? project.visualCaption ?? '주요 기능 연결 · 구성도'}{detail && project.image && <> · <a href={project.image.src}>원본 보기</a></>}</figcaption>
    </figure>
  );
}
