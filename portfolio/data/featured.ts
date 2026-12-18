export interface ProjectCase {
  id: string;
  name: string;
  company: string;
  subtitle: string;
  kind: string;
  summary: string;
  problem: string;
  role: string;
  outcome: string;
  flow: string[];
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
    company: '레오핏테크',
    subtitle: '근태 운영 업무를 모바일 채팅으로',
    kind: '스테이징 검증',
    summary: '근태 운영 업무를 대화로 요청할 수 있는 모바일 앱을 설계하고, 모델 응답부터 앱 재실행 후 상태 복원까지 검증했습니다.',
    problem: '근태 담당자가 모바일에서 운영 업무를 대화로 요청하고, 앱을 다시 열었을 때도 이전 흐름을 이어갈 수 있어야 했습니다.',
    role: '대화형 업무 흐름과 앱·서버 구조를 설계하고, Flutter 앱 개발과 Python AX 서버 연동 및 통합 검증을 맡았습니다.',
    outcome: '실제 모델 응답 · 재실행 후 대화 복원',
    flow: ['Flutter 앱', 'Python AX 서버', 'Codex SDK · GPT'],
    architecture: '앱은 서버를 통해 모델에 요청을 전달하고 결과를 대화 화면에 표시합니다. 기존 웹과 AX 앱·서버의 코드 및 배포 흐름을 분리해 각각 검증할 수 있도록 설계했습니다.',
    tech: ['Flutter', 'Dart', 'Python', 'Codex SDK', 'GPT'],
    checks: [
      { title: 'iOS 시뮬레이터에서 실제 모델 응답', description: '앱과 서버에 기록된 요청·응답 ID와 본문을 대조해 실제 모델 응답이 화면까지 도달하는 것을 확인했습니다.' },
      { title: '앱 재실행 후 대화 복원', description: '추가 모델 호출 없이 이전 대화가 복원되는 것을 확인했습니다.' },
    ],
    image: { src: '/work/timefit-ax-staging.png', width: 890, height: 1808, alt: 'TimeFit AX 스테이징 앱의 홈과 추천 업무', caption: '2026.12.17 스테이징 홈 · 통합 검증 환경' },
  },
  {
    id: 'timefit-web',
    name: 'TimeFit 웹 SaaS',
    company: '레오핏테크',
    subtitle: '기존 권한 모델 안에서 급여 초안 저장 복구',
    kind: '웹 운영 반영',
    summary: '급여 초안 저장 시 발생한 403 오류를 복구하고, 기존 권한과 급여 정책을 유지한 채 운영에 반영했습니다.',
    problem: '급여 초안 저장 시 403 오류가 발생했습니다. 저장 기능을 복구하면서 기존 급여 정책과 DB 접근 권한을 유지해야 했습니다.',
    role: '저장 요청을 추적하고, 기존 저장 함수를 재사용하는 범위로 수정한 뒤 회귀 테스트와 웹 운영 반영을 확인했습니다.',
    outcome: '급여 저장 403 해결 · 전체 테스트 375개 통과',
    flow: ['급여 초안 저장 요청', '기존 권한 정책', '기존 저장 함수'],
    architecture: '급여 초안 저장 요청을 기존 저장 함수에 연결했습니다. 화면 동작과 데이터 접근 정책의 경계를 그대로 두고 저장 경로를 수정했습니다.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    checks: [{ title: '전체 테스트 375개 통과', description: '신규 회귀 테스트 6개를 포함한 전체 테스트가 통과했고 웹 운영 반영을 확인했습니다.' }],
    link: { href: 'https://timefit-omega.vercel.app/', label: 'TimeFit 운영 웹 · 로그인 필요' },
  },
  {
    id: 'devgym',
    name: 'DevGym Manager',
    company: '레오핏테크',
    subtitle: '체육관 회원·출석을 관리하는 웹과 앱',
    kind: 'Google Play 공개',
    summary: '체육관에서 회원과 출석 현황을 관리할 수 있도록 관리자 웹과 Flutter 앱의 기능을 개발했습니다.',
    problem: '체육관 운영자가 관리자 웹과 현장 모바일 앱에서 회원 정보와 출석을 확인하고 관리할 수 있어야 했습니다.',
    role: 'Next.js 관리자 웹과 Flutter 앱의 회원·출석 기능을 구현하고 로그인과 푸시 알림을 연동했습니다.',
    outcome: '회원·출석 기능 · Google Play 공개',
    flow: ['Next.js 관리자 웹 · Flutter 앱', 'Supabase 인증 · FCM 알림'],
    architecture: '관리자 웹과 모바일 앱의 역할을 나눴습니다. 로그인에는 Supabase 인증을, 모바일 푸시에는 FCM을 연결했습니다.',
    tech: ['Next.js', 'TypeScript', 'Flutter', 'Supabase', 'FCM'],
    checks: [{ title: 'Google Play 공개 등록', description: 'DevGym Manager의 공개 앱 소개와 제품 화면을 확인할 수 있습니다.' }],
    image: { src: '/work/devgym-play-schedule.jpg', width: 538, height: 1200, alt: 'DevGym Manager의 수업 캘린더 화면', caption: '수업 캘린더 · Google Play 공개 이미지' },
    link: { href: 'https://play.google.com/store/apps/details?hl=ko&id=com.leofitTech.devmanager.admin.dev_manager', label: 'DevGym Manager · Google Play' },
  },
];

export const resumePdf = '/resume/sung-hwan-lim.pdf';
export const githubProfile = 'https://github.com/sh414lim';

interface Employment {
  company: string;
  role: string;
  start: string;
  end?: string;
  focus: string;
  work: { name: string; description: string; projectId?: string }[];
}

export const experience: Employment[] = [
  {
    company: '레오핏테크', role: '풀스택·AX 개발자', start: '2024-12',
    focus: '근태·체육관 운영 SaaS의 웹과 앱, 대화형 AX 기능을 설계하고 개발합니다.',
    work: [
      { name: 'TimeFit AX', projectId: 'timefit-ax', description: 'Flutter 앱과 Python AX 서버 연동을 개발하고 실제 모델 응답과 앱 재실행 후 대화 복원을 검증했습니다.' },
      { name: 'TimeFit 웹 SaaS', projectId: 'timefit-web', description: '급여 초안 저장 403 오류를 해결하고 전체 테스트 375개 통과와 운영 반영을 확인했습니다.' },
      { name: 'DevGym Manager', projectId: 'devgym', description: '관리자 웹과 Flutter 앱의 회원·출석 기능을 개발하고 인증·알림을 연동했습니다.' },
      { name: 'PlayPlanet', projectId: 'playplanet', description: 'Flutter 앱의 상점 연동과 QR·NFC 결제 흐름을 개발했습니다.' },
    ],
  },
  {
    company: '레오소프트', role: '풀스택 개발자', start: '2024-02', end: '2024-12',
    focus: '다국어 콘텐츠 서비스와 골프 레슨 예약 서비스의 웹·API·앱을 개발했습니다.',
    work: [
      { name: 'AboutKorea', projectId: 'aboutkorea', description: '다국어 서비스 기획부터 배포까지 주도하고 Next.js 화면과 Node.js API를 설계·구현했습니다.' },
      { name: '골프링', projectId: 'golfring', description: '예약 웹과 API를 개발하고 예약 확인 알림톡과 관리자 앱의 OCR 기능을 구현했습니다.' },
    ],
  },
  {
    company: '마이스허브', role: '소프트웨어 엔지니어', start: '2021-10', end: '2024-02',
    focus: '전시·상담회 운영에 필요한 결제와 전시 플랫폼, 사내 도구를 개발했습니다.',
    work: [
      { name: 'MICE 결제시스템', projectId: 'mice-payment', description: '전시·상담회 티켓 판매와 PG 결제를 연동하고 관리자 결제 관리 흐름을 구현했습니다.' },
      { name: '전시 플랫폼', description: 'Next.js·Spring Boot·MyBatis 기반 관리 기능을 개발하고 Vue 온라인 전시를 유지보수했습니다.' },
      { name: '사내 업무 도구', description: 'React·Redux 기반 사내 업무 도구 리뉴얼과 기능 개발을 맡았습니다.' },
    ],
  },
];

export const skillGroups = [
  { label: '웹', items: 'React · Next.js · TypeScript · Vue' },
  { label: '모바일', items: 'Flutter · Dart' },
  { label: '서버 · 데이터', items: 'Python · Node.js · Supabase/PostgreSQL · Spring · MyBatis · MySQL' },
  { label: 'AX · 운영', items: 'GPT · Codex SDK · Git · CI · Vercel · Docker' },
];
