export interface ProjectCase {
  id: string;
  name: string;
  subtitle: string;
  kind: string;
  summary: string;
  role: string;
  architecture: string;
  tech: string[];
  checks: { title: string; description: string }[];
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  link?: { href: string; label: string };
}

export const featured: ProjectCase[] = [
  {
    id: 'timefit-ax',
    name: 'TimeFit AX',
    subtitle: '근태 운영 업무를 모바일 채팅으로',
    kind: 'AX · 스테이징',
    summary: 'Flutter 앱에서 운영 업무를 대화로 요청하고, 실제 모델 응답과 앱 재실행 후 대화 복원을 검증했습니다.',
    role: '운영 업무를 모바일 채팅에서 다룰 수 있도록 제품 흐름과 아키텍처를 설계했습니다. Flutter 앱과 Python AX 서버 연동, 통합 검증을 맡았습니다.',
    architecture: 'Flutter 앱의 요청을 Python AX 서버로 전달하고 Codex SDK를 통해 GPT 응답을 앱에 반환했습니다. 기존 웹과 AX 앱·서버의 코드 및 배포 흐름을 분리했습니다.',
    tech: ['Flutter', 'Dart', 'Python', 'Codex SDK', 'GPT'],
    checks: [
      { title: 'iOS 시뮬레이터에서 실제 모델 응답', description: '앱과 서버의 요청·응답 ID와 본문을 대조했습니다.' },
      { title: '앱 재실행 후 대화 복원', description: '추가 모델 호출 없이 이전 대화가 복원되는 것을 확인했습니다.' },
    ],
    image: { src: '/work/timefit-ax-staging.png', width: 890, height: 1808, alt: 'TimeFit AX 스테이징 앱의 홈과 추천 업무', caption: '2026.12.17 스테이징 홈 · 통합 검증 환경' },
  },
  {
    id: 'timefit-web',
    name: 'TimeFit 웹 SaaS',
    subtitle: '기존 권한 모델 안에서 급여 초안 저장 복구',
    kind: 'WEB · 운영',
    summary: '급여 초안 저장 403 오류를 해결했습니다. 기존 권한과 급여 정책을 유지하고 운영 반영까지 확인했습니다.',
    role: '저장 오류를 추적하고 화면, 급여 정책, DB 권한을 유지하는 조건에서 수정 범위를 정했습니다.',
    architecture: '급여 초안 저장 요청을 기존 저장 함수에 연결했습니다. 화면과 데이터 접근 정책의 경계를 유지했습니다.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    checks: [{ title: '전체 테스트 375개 통과', description: '신규 회귀 테스트 6개를 포함한 전체 테스트가 통과했고 웹 운영 반영을 확인했습니다.' }],
    link: { href: 'https://timefit-omega.vercel.app/', label: 'TimeFit 운영 웹 · 로그인 필요' },
  },
  {
    id: 'devgym',
    name: 'DevGym Manager',
    subtitle: '체육관 회원·출석을 관리하는 웹과 앱',
    kind: 'WEB + APP · Google Play',
    summary: '체육관 현장에서 쓰는 회원 관리와 출석 기능을 개발하고 인증·알림을 연결했습니다.',
    role: '관리자 웹과 Flutter 앱에서 회원과 출석을 확인하고 관리하는 기능을 개발했습니다.',
    architecture: '관리자 웹과 모바일 앱의 역할을 나누고, 회원·출석 흐름에 Supabase 인증과 FCM 알림을 연결했습니다.',
    tech: ['Next.js', 'TypeScript', 'Flutter', 'Supabase', 'FCM'],
    checks: [{ title: 'Google Play 공개 등록', description: 'DevGym Manager의 공개 앱 소개와 제품 화면을 확인할 수 있습니다.' }],
    image: { src: '/work/devgym-play-schedule.jpg', width: 538, height: 1200, alt: 'DevGym Manager의 수업 캘린더 화면', caption: '수업 캘린더 · Google Play 공개 이미지' },
    link: { href: 'https://play.google.com/store/apps/details?hl=ko&id=com.leofitTech.devmanager.admin.dev_manager', label: 'DevGym Manager · Google Play' },
  },
];

export const resumePdf = '/resume/sung-hwan-lim.pdf';
export const githubProfile = 'https://github.com/sh414lim';

export const experience = [
  { company: '레오핏테크', role: '풀스택 개발자', period: '2024.12 – 2026.03', highlights: [
    'DevGym 관리자 웹·Flutter 앱의 회원·출석 기능 개발 및 인증·알림 연동',
    'TimeFit 웹 급여 초안 저장 개선, 신규 6개를 포함한 전체 테스트 375개 통과 및 운영 반영',
    'PlayPlanet · Flutter 기반 상점 연동 및 결제 기능 개발',
  ] },
  { company: '레오소프트', role: '풀스택 개발자', period: '2024.02 – 2024.12', highlights: [
    'AboutKorea 다국어 서비스 기획·개발·배포',
    '골프링 예약·운영 기능 개발',
  ] },
  { company: '마이스허브', role: '소프트웨어 엔지니어', period: '2021.10 – 2024.02', highlights: [
    '커머스 재고·상품·구매/PG·환불·쿠폰의 데이터 모델, API, 화면 설계 및 구현',
    'Next.js·Spring Boot·MyBatis 전시 플랫폼 기능 개발 및 Vue 온라인 전시 유지보수',
    'React·Redux 사내 업무툴 리뉴얼 및 주요 기능 개발',
  ] },
];

export const skillGroups = [
  { label: '웹', items: 'React · Next.js · TypeScript · Vue' },
  { label: '모바일', items: 'Flutter · Dart' },
  { label: '서버 · 데이터', items: 'Python · Node.js · Supabase/PostgreSQL · Spring · MyBatis · MySQL' },
  { label: 'AX · 운영', items: 'GPT · Codex SDK · Git · CI · Vercel · Docker' },
];
