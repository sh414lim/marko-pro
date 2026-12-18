import Image from 'next/image';
import type { ProjectCase } from '@/data/featured';

export default function CaseVisual({ project, detail = false }: { project: ProjectCase; detail?: boolean }) {
  const screenshot = project.image && (
    <Image
      src={project.image.src}
      width={project.image.width}
      height={project.image.height}
      alt={project.image.alt}
      sizes={detail ? '270px' : '155px'}
    />
  );

  return (
    <figure className={`case-visual visual-${project.id}${detail ? ' visual-detail' : ''}`}>
      {project.image ? (
        screenshot
      ) : (
        <ol className="flow-diagram" aria-label="급여 초안 저장 경로">
          {project.flow.map((step) => <li key={step}>{step}</li>)}
        </ol>
      )}
      <figcaption>{project.image?.caption ?? '급여 초안 저장 경로 · 설명도'}{detail && project.image && <> · <a href={project.image.src}>원본 보기</a></>}</figcaption>
    </figure>
  );
}
