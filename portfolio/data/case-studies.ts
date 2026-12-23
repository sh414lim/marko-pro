import { featured, type ProjectCase } from './featured';
import { projects } from './projects';

const context: Record<string, { problem: string; flow: string[]; category: ProjectCase['category']; architecture: string }> = {
  bro: { problem: '주변 체육관의 정보를 확인하고 상담·결제로 이어지는 모바일 흐름이 필요했습니다.', flow: ['주변 체육관 검색', '상세 · 상담 신청', '결제 · 알림'], category: '모바일', architecture: 'Flutter 화면에서 위치 기반 탐색·상세·상담을 연결하고 Supabase 가입·로그인, FCM 알림과 전화번호 기반 출석 기능을 구성했습니다.' },
  playplanet: { problem: '상점 탐색과 본인인증·결제·적립을 앱과 웹 화면 사이에서 일관되게 이용할 수 있어야 했습니다.', flow: ['상점 탐색 · 지도', 'PASS 본인인증', 'QR/NFC 결제 · 적립'], category: '연동·결제', architecture: '네이버 지도 기반 상점 화면과 PASS 인증·결제 내역·출석·스탬프를 연결하고 WebView 인터페이스 및 Bloc/Provider 상태 관리 구조를 정리했습니다.' },
  golfring: { problem: '사용자 예약과 현장의 확인·관리 업무를 연결하고 서비스 이벤트를 빠르게 파악해야 했습니다.', flow: ['예약 웹 · API', '알림톡 · 운영 로그', 'Flutter 관리자 앱'], category: '연동·결제', architecture: 'React·Next.js 예약 웹과 Node.js API, Kakao 알림톡과 Slack Webhook을 연결했습니다. 현장 도구에서는 Flutter 관리자·키오스크와 Google Vision OCR을 다뤘습니다.' },
  aboutkorea: { problem: '언어와 국가가 다른 사용자에게 한국 뉴스·어휘·환율을 제공하고 운영자는 다국어 콘텐츠를 관리할 수 있어야 했습니다.', flow: ['뉴스 · 콘텐츠 관리', '번역 · TTS · 환율 API', '다국어 웹 · Flutter 앱'], category: 'AI·자동화', architecture: '접속 국가별 UI와 ChatGPT 뉴스 번역, Naver Cloud TTS·환율 API를 연결했습니다. Next.js 관리자에서 뉴스 등록·번역 관리를 제공하고 Node.js API와 Flutter 앱을 개발했습니다.' },
  wooring: { problem: '위치 정보와 학원 데이터를 웹·모바일 서비스에서 활용할 수 있는 구조로 연결해야 했습니다.', flow: ['위치 · 학원 데이터', 'Google Maps · DB', '웹 · Flutter 앱'], category: '모바일', architecture: 'Google Maps 기반 실시간 위치 추적·지오펜싱을 개발하고 Python·Selenium으로 수집한 학원 데이터를 DB에 적재했습니다.' },
  yukhoe: { problem: '물류 데이터를 관리·추적할 수 있는 관리자 앱과 영수증 텍스트를 입력에 활용하는 기능이 필요했습니다.', flow: ['영수증 이미지', 'Google Vision OCR', '관리자 데이터 입력'], category: 'AI·자동화', architecture: 'Flutter 관리자 앱의 아키텍처·데이터 구조와 물류 관리 기능을 설계하고 Google Vision API로 추출한 영수증 텍스트를 입력에 활용했습니다.' },
  durep: { problem: '커머스 이용 흐름을 웹과 모바일에서 제공하고 기존 커머스 서비스와 연결해야 했습니다.', flow: ['Next.js · Flutter', 'Supabase 인증·DB', 'Cafe24 커머스'], category: '연동·결제', architecture: 'Flutter 앱·Next.js 웹에 Supabase 인증·데이터와 Cafe24 커머스 연동을 구성했습니다.' },
  fss: { problem: '캠페인 메시지를 인터랙션과 반응형 웹 화면으로 전달해야 했습니다.', flow: ['캠페인 콘텐츠', '애니메이션 · 사운드', '반응형 랜딩페이지'], category: '웹·SaaS', architecture: 'JavaScript·GSAP·Howler.js·tsParticles로 화면·사운드 효과를 구성하고 Vite 빌드와 반응형 처리를 개발했습니다.' },
  'mice-payment': { problem: '전시·상담회의 티켓·결제 결과와 행사별 구매·운영 데이터를 관리할 수 있어야 했습니다.', flow: ['행사별 티켓 · 구매', 'PG 결제 · 결과 처리', '관리자 결제 관리'], category: '연동·결제', architecture: '티켓 판매와 PG 결과를 관리자 화면·데이터로 연결하고 운영 오류·요구사항에 대응했습니다. 커머스의 상품·재고·구매·환불·쿠폰 데이터 모델·API·화면 구현에도 참여했습니다.' },
  'mice-crm': { problem: '전시·행사 운영자가 모바일에서 관리 업무를 처리할 수 있는 도구가 필요했습니다.', flow: ['관리자 업무 정의', 'Flutter 앱 구현', '배포 · 요구사항 대응'], category: '모바일', architecture: '관리자 업무를 모바일 화면과 데이터 흐름으로 옮기고 초기 기획·아키텍처부터 Flutter 개발·배포·유지보수에 참여했습니다.' },
};

const archived: ProjectCase[] = projects.filter(({ id }) => id !== 'devgym').map((project) => {
  const detail = context[project.id];
  const bullets = project.bullets.filter((line) => !/AI 알고리즘|양대 마켓|Android.*iOS|단독/.test(line));
  return {
    id: project.id,
    name: project.id === 'mice-payment' ? 'MICE 결제·커머스' : project.id === 'fss' ? '보이스피싱 예방 캠페인' : project.name,
    company: project.id === 'fss' ? '캠페인 프로젝트' : project.company,
    subtitle: project.nameKo,
    kind: project.id === 'aboutkorea' ? '기획·개발·배포' : '개발·유지보수',
    category: detail.category,
    summary: project.id === 'bro' ? '위치 기반 체육관 검색·상세·상담·결제 흐름을 연결한 Flutter 모바일 서비스입니다.' : project.id === 'mice-crm' ? '행사 CRM 관리자 앱의 기획·아키텍처와 개발·배포·유지보수에 참여했습니다.' : project.id === 'fss' ? '보이스피싱 예방 캠페인의 인터랙티브 웹 화면과 애니메이션·사운드 효과를 개발했습니다.' : detail.architecture,
    problem: detail.problem,
    role: project.id === 'fss' ? '인터랙티브 프론트엔드 화면·반응형·빌드 구성을 개발했습니다.' : project.role + '을 맡아 아래 기능을 구현했습니다.',
    outcome: project.id === 'aboutkorea' ? 'ChatGPT 번역 · TTS · 환율 API 통합' : project.nameKo,
    flow: detail.flow,
    architecture: detail.architecture,
    tech: project.tech.filter((tech) => tech !== 'AI API'),
    checks: bullets.map((description, i) => ({ title: `담당 구현 ${String(i + 1).padStart(2, '0')}`, description })),
    decisions: project.id === 'aboutkorea' ? [{ title: '모델을 콘텐츠 운영 기능에 연결', description: '번역 API를 뉴스 등록·관리·노출 흐름에 연결하고 음성·환율 기능을 함께 구성했습니다.' }] : undefined,
    scope: project.id === 'fss' ? '캠페인 UI 개발 경험입니다. 특정 기관과의 직접 계약 실적으로 표기하지 않습니다.' : '기존 프로젝트 수행 기록을 기준으로 담당 구현을 정리했습니다.',
    visualCaption: '주요 기능 연결 · 서비스 구성도',
    code: project.id === 'aboutkorea' ? { href: 'https://github.com/sh414lim/About_Korea', label: '관련 저장소 보기' } : undefined,
  };
});

const additional: ProjectCase[] = [
  {
    id: 'mice-exhibition', name: '전시 플랫폼', company: '마이스허브', category: '웹·SaaS', kind: '웹·서버 개발',
    subtitle: '전시 관리 기능과 온라인 전시 유지보수', summary: 'Next.js·Spring Boot·MyBatis 관리 기능 개발과 Vue 기반 온라인 전시 유지보수를 수행했습니다.',
    problem: '새로운 전시 관리 기능을 개발하면서 기존 온라인 전시 서비스도 유지해야 했습니다.', role: '관리 기능과 웹·서버 연동, Vue·JSP 기반 기존 서비스 유지보수를 맡았습니다.',
    outcome: 'Next.js · Spring Boot · Vue', flow: ['관리자 웹', 'Spring Boot · MyBatis', '전시 데이터'],
    architecture: 'Next.js 화면과 Spring Boot·MyBatis 기능을 개발하고 기존 Vue·JSP 서비스의 개선 요구에 대응했습니다.', tech: ['Next.js', 'Spring Boot', 'MyBatis', 'Vue', 'JSP'],
    checks: [{ title: '개발 범위', description: '전시 플랫폼의 관리 기능과 온라인 전시 서비스 유지보수.' }], scope: '신규 기능과 레거시를 함께 다룬 웹·서버 경험입니다.', visualCaption: '전시 관리 · 구성도',
  },
  {
    id: 'mice-internal', name: '사내 업무 도구', company: '마이스허브', category: '웹·SaaS', kind: '리뉴얼·기능 개발',
    subtitle: 'React·Redux 업무 화면 개선', summary: 'React·Redux 기반 사내 업무 도구의 코드·상태 관리·주요 기능을 리뉴얼했습니다.',
    problem: '기존 업무 화면과 상태 관리 구조를 개선하면서 새로운 요구사항을 반영해야 했습니다.', role: 'React·Redux 코드 리뉴얼과 상태 관리·기능 개발을 수행했습니다.',
    outcome: '기존 코드 개선 · 상태 관리', flow: ['업무 요구사항', 'React · Redux', '업무 화면 개선'],
    architecture: '컴포넌트와 Redux 상태 흐름을 다루며 업무 기능과 기존 코드를 개선했습니다.', tech: ['React', 'Redux', 'JavaScript'],
    checks: [{ title: '개발 범위', description: '사내 업무 도구 리뉴얼·상태 관리·주요 기능 개발.' }], scope: '사내 운영 도구의 유지보수·개선 사례입니다.', visualCaption: '업무 도구 · 개선 범위',
  },
  {
    id: 'orderfit', name: 'OrderFit', company: '프로젝트', category: '웹·SaaS', kind: '웹 프로토타입',
    subtitle: '영수증에서 발주·재고 관리까지', summary: '영수증 검토·확정과 업체별 발주금액·품목 단가·재고 사용량을 다루는 웹 프로토타입입니다.',
    problem: '영수증·발주·재고 정보를 하나의 업무 흐름에서 검토할 수 있는 구조가 필요했습니다.', role: '발주·재고 UI와 데이터·API 설계를 다룬 프로토타입 프로젝트입니다.',
    outcome: '영수증 검토 · 발주·재고 설계', flow: ['영수증 검토 · 확정', '발주 · 단가 이력', '재고 원장 · 사용량'],
    architecture: 'OCR 결과를 가정한 검토 UI와 발주·단가·재고 화면을 구성하고 Supabase 스키마·Storage 정책·재고 원장·확정 RPC를 준비했습니다.', tech: ['JavaScript', 'Supabase', 'PostgreSQL', 'RPC'],
    checks: [{ title: '프로토타입·DB 설계', description: '저장소의 화면과 제품·Supabase 구성 문서에 기록된 범위입니다.' }],
    scope: '실제 OCR 엔진 연동이나 운영 DB 적용·고객 실사용 완료를 의미하지 않습니다.', visualCaption: '발주·재고 · 업무 설계도',
    code: { href: 'https://github.com/sh414lim/order-fit', label: '프로토타입 소스 보기' },
  },
  {
    id: 'video-studio', name: 'Restaurant Video Studio', company: '프로젝트', category: 'AI·자동화', kind: '로컬 자동화 MVP',
    subtitle: '영상 편집계획과 품질 검사 구조화', summary: '레스토랑 영상의 편집계획·프리뷰·품질 검사·승인 대기를 다루는 로컬 우선 MVP입니다.',
    problem: '원본과 목표를 편집계획으로 옮기고 결과물의 품질·사실성을 검토하는 절차가 필요했습니다.', role: '편집계획·JSON 스키마·정책·상태 전이와 로컬 CLI를 다룬 프로젝트입니다.',
    outcome: '편집계획 · QC · 승인 상태', flow: ['원본 매니페스트', '편집계획 · 프리뷰', 'QC · 승인 대기'],
    architecture: '원본·편집계획·QC·승인을 공통 스키마로 나누고 사실·권리·비용 조건과 상태 전이를 로컬 코어에서 검사하도록 구성했습니다.', tech: ['JSON Schema', 'CLI', 'FFmpeg', '워크플로 자동화'],
    checks: [{ title: '로컬 코어 구현', description: '계획·정책·품질 검사·CLI와 합성 fixture 기반 검증 범위입니다.' }],
    scope: '실제 레스토랑 영상 검증과 Adobe·CapCut·SNS 연동은 완료 범위에 포함되지 않습니다.', visualCaption: '편집계획부터 검토까지 · 업무 흐름',
  },
];

export const archiveProjects = [...archived, ...additional];
export const allProjects = [...featured, ...archiveProjects];
