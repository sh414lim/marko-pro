# 임성환 · 풀스택·AX 개발자 포트폴리오

Next.js App Router 기반 개인 포트폴리오입니다. 운영 SaaS·Flutter·Applied AI 사례, 3개 회사 경력과 18개 프로젝트를 제공합니다.

## 개발

Node.js 22와 npm을 사용합니다.

```bash
cd portfolio
npm ci
npm run dev
npm run build
```

포트 바인딩이 제한된 환경에서는 `npm run build -- --webpack`으로 프로덕션 빌드를 검증할 수 있습니다. 화면 검토는 Vercel 미리보기에서 수행합니다.

## 콘텐츠

- `data/profile.ts`: 이름·직무·소개
- `data/featured.ts`: 대표 사례·회사 경력·기술·학력
- `data/case-studies.ts`: 기존 이력과 추가 사례를 공개용 구조로 정리하는 18개 상세 페이지 데이터
- `components/sections/ProjectArchive.tsx`: 분야별 프로젝트 필터
- `app/work/[slug]/page.tsx`: 정적 상세 페이지

경력 기간·직책과 검증 범위를 먼저 확정한 후 공개 데이터에 반영합니다. 로컬 MVP·실API 검증·운영 배포·마켓 공개를 구분하며, 근거 없는 기여율·성과 수치는 사용하지 않습니다.

## 이력서 PDF

웹과 같은 경력·대표 사례 데이터로 PDF를 생성합니다. Python 3, PyMuPDF 및 한글 TrueType 폰트가 필요합니다. 기본 폰트 경로는 `scripts/render_resume.py`에 정의되어 있습니다.

```bash
python3 -m pip install PyMuPDF
npm run resume
```

결과는 `public/resume/sung-hwan-lim.pdf`입니다. 생성 후 텍스트·링크·페이지 렌더를 확인하고 커밋합니다. 배포 시 PDF를 다시 생성하지 않습니다.

## 배포

GitHub `sh414lim/marko-pro`의 `portfolio` 디렉터리를 기존 Vercel 프로젝트에 연결합니다. 작업 브랜치 미리보기에서 데스크톱·모바일·필터·상세 링크·PDF를 확인한 후 `main`에 반영합니다.
