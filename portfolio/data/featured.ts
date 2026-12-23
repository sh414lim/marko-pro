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
  decisions?: { title: string; description: string }[];
  scope?: string;
  category?: 'AI·자동화' | '웹·SaaS' | '모바일' | '연동·결제';
  visualCaption?: string;
  code?: { href: string; label: string };
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  link?: { href: string; label: string };
}

export const featured: ProjectCase[] = [
  {
    id: 'timefit-ax',
    name: 'TimeFit AX',
    company: '레오핏테크',
    subtitle: '근태 운영 업무를 모바일 채팅으로',
    kind: '로컬·스테이징 검증',
    category: 'AI·자동화',
    summary: '근태 운영 업무를 대화로 요청할 수 있는 모바일 앱을 설계하고, 모델 응답부터 앱 재실행 후 상태 복원까지 검증했습니다.',
    problem: '근태 담당자가 모바일에서 운영 업무를 대화로 요청하고, 앱을 다시 열었을 때도 이전 흐름을 이어갈 수 있어야 했습니다.',
    role: '대화형 업무 흐름과 앱·서버 구조를 설계하고, Flutter 앱 개발과 Python AX 서버 연동 및 통합 검증을 맡았습니다.',
    outcome: '실제 모델 응답 · 재실행 후 대화 복원',
    flow: ['Flutter 앱', 'Python AX 서버', 'Codex SDK · GPT'],
    architecture: '앱은 서버를 통해 모델에 요청을 전달하고 결과를 대화 화면에 표시합니다. 기존 웹과 AX 앱·서버의 코드 및 배포 흐름을 분리해 각각 검증할 수 있도록 설계했습니다.',
    tech: ['Flutter', 'Dart', 'Python', 'Codex SDK', 'GPT'],
    checks: [
      { title: '실제 모델 응답 1건', description: '2026.12.17 검증 기록 기준, iPhone 16 Pro 시뮬레이터에서 앱·서버의 요청·응답 ID와 본문을 대조했습니다.' },
      { title: '앱 재실행 후 대화 복원', description: '추가 모델 호출 없이 이전 대화가 복원되는 것을 확인했습니다.' },
    ],
    decisions: [
      { title: '앱·서버·모델의 책임 분리', description: '앱은 입력·전송 상태·대화 표시를, Python 서버는 모델 호출과 응답 반환을 맡도록 설계했습니다.' },
      { title: '요청 ID를 통한 실제 왕복 추적', description: '전송 대기열·서버 수신·앱의 응답을 같은 요청 ID로 대조해 답변이 화면까지 도달했는지 확인했습니다.' },
      { title: '대화 복원과 모델 세션 분리', description: '저장된 대화의 복원과 모델 로그인·스레드 재개를 별도로 다뤄, 앱 재실행 때 모델을 다시 호출하지 않도록 확인했습니다.' },
    ],
    scope: '로컬·스테이징 통합 검증 사례입니다. 현재 기본 staging은 로컬 채팅 검증용 구성이며, 고객 환경의 서버 운영 배포나 앱스토어 출시를 의미하지 않습니다.',
    code: { href: 'https://github.com/sh414lim/timefit-ax_agent', label: 'Flutter 소스 보기' },
    image: { src: '/work/timefit-ax-staging.png', width: 890, height: 1808, alt: 'TimeFit AX 스테이징 앱의 홈과 추천 업무', caption: '2026.12.17 스테이징 홈 · 통합 검증 환경' },
  },
  {
    id: 'timefit-web',
    name: 'TimeFit 웹 SaaS',
    company: '레오핏테크',
    subtitle: '기존 권한 모델 안에서 급여 초안 저장 복구',
    kind: '웹 운영 반영',
    category: '웹·SaaS',
    summary: '급여 초안 저장 시 발생한 403 오류를 복구하고, 기존 권한과 급여 정책을 유지한 채 운영에 반영했습니다.',
    problem: '급여 초안 저장 시 403 오류가 발생했습니다. 저장 기능을 복구하면서 기존 급여 정책과 DB 접근 권한을 유지해야 했습니다.',
    role: '저장 요청을 추적하고, 기존 저장 함수를 재사용하는 범위로 수정한 뒤 회귀 테스트와 웹 운영 반영을 확인했습니다.',
    outcome: '급여 저장 403 해결 · 전체 테스트 375개 통과',
    flow: ['급여 초안 저장 요청', '기존 권한 정책', '기존 저장 함수'],
    architecture: '급여 초안 저장 요청을 기존 저장 함수에 연결했습니다. 화면 동작과 데이터 접근 정책의 경계를 그대로 두고 저장 경로를 수정했습니다.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    checks: [{ title: '전체 테스트 375개 통과', description: '2026.12.17 검증 기록 기준, 신규 저장 회귀 테스트 6개가 전체 테스트에 포함됩니다. 수정본의 웹 운영 반영을 확인했습니다.' }],
    decisions: [
      { title: '기존 권한을 검사하는 RPC 재사용', description: '테이블 직접 쓰기 경로를 사업장 권한과 마감 상태를 확인하는 기존 저장 함수로 연결했습니다.' },
      { title: '급여 계산과 화면 흐름 유지', description: '운영 정책을 유지하면서 저장 오류에 수정 범위를 한정했습니다.' },
      { title: '재시도·오래된 초안 검증', description: '같은 요청 ID를 재사용하고 이전 초안이 최신 내용을 덮어쓰지 않는지 확인했습니다.' },
    ],
    scope: '급여 초안 저장 오류의 수정·운영 반영 사례입니다. 테스트 수는 해당 시점의 회귀 검증 결과입니다.',
    visualCaption: '급여 초안 저장 경로 · 설계 설명도',
    code: { href: 'https://github.com/sh414lim/time-fit', label: '웹 소스 보기' },
    link: { href: 'https://timefit-omega.vercel.app/', label: 'TimeFit 운영 웹 · 로그인 필요' },
  },
  {
    id: 'devgym',
    name: 'DevGym Manager',
    company: '레오핏테크',
    subtitle: '체육관 회원·출석을 관리하는 웹과 앱',
    kind: 'Google Play 공개',
    category: '모바일',
    summary: '체육관에서 회원과 출석 현황을 관리할 수 있도록 관리자 웹과 Flutter 앱의 기능을 개발했습니다.',
    problem: '체육관 운영자가 관리자 웹과 현장 모바일 앱에서 회원 정보와 출석을 확인하고 관리할 수 있어야 했습니다.',
    role: 'Next.js 관리자 웹과 Flutter 앱의 회원·출석 기능을 구현하고 로그인과 푸시 알림을 연동했습니다.',
    outcome: '회원·출석 기능 · Google Play 공개',
    flow: ['Next.js 관리자 웹 · Flutter 앱', 'Supabase 인증 · FCM 알림'],
    architecture: '관리자 웹과 모바일 앱의 역할을 나눴습니다. 로그인에는 Supabase 인증을, 모바일 푸시에는 FCM을 연결했습니다.',
    tech: ['Next.js', 'TypeScript', 'Flutter', 'Supabase', 'FCM'],
    checks: [{ title: 'Google Play 공개 등록', description: 'DevGym Manager의 공개 앱 소개와 제품 화면을 확인할 수 있습니다.' }],
    decisions: [
      { title: '웹과 현장 모바일의 역할 구분', description: '회원·출석 확인과 관리 업무를 각 사용 맥락에 맞게 구현하고 운영 데이터를 연결했습니다.' },
      { title: '화면과 함께 인증·알림 연결', description: '회원·출석 기능에 Supabase 로그인·데이터와 FCM 푸시를 통합했습니다.' },
    ],
    scope: '공개 마켓 증빙은 Android 앱 기준입니다. 체육관 탐색·상담을 위한 사용자 앱 Bro와 관리자 제품을 구분했습니다.',
    image: { src: '/work/devgym-play-schedule.jpg', width: 538, height: 1200, alt: 'DevGym Manager의 수업 캘린더 화면', caption: '수업 캘린더 · Google Play 공개 이미지' },
    link: { href: 'https://play.google.com/store/apps/details?hl=ko&id=com.leofitTech.devmanager.admin.dev_manager', label: 'DevGym Manager · Google Play' },
  },
  {
    id: 'hankki', name: '한끼', company: '프로젝트', category: 'AI·자동화',
    subtitle: '문서 검색과 도구 호출을 연결한 요리 Q&A', kind: '로컬 RAG MVP',
    summary: '요리·레시피·식재료 질문을 다루는 문서 검색형 에이전트입니다. 세션 저장, 임베딩 검색, 도구 호출 루프와 대화 복구 구조를 구성한 로컬 MVP입니다.',
    problem: '필요한 문서를 검색하고 대화 문맥을 이어가면서 모델 연결 실패와 반복되는 도구 호출을 다룰 수 있는 구조가 필요했습니다.',
    role: 'FastAPI·SQLite 웹 채팅과 세션, 문서 검색 및 도구 호출·복구 흐름을 구현한 프로젝트입니다.',
    outcome: '문서 검색 · 도구 호출 루프 · 대화 저장',
    flow: ['문서 분할 · 임베딩', 'search_knowledge 도구', '응답 · SQLite 대화 저장'],
    architecture: '문서를 분할·임베딩해 SQLite에 저장하고 코사인 유사도로 상위 문서를 검색합니다. Responses API의 도구 호출을 반복 상한 안에서 처리하고, 대화 연결 실패 시 저장된 최근 메시지로 문맥을 재구성합니다.',
    tech: ['Python', 'FastAPI', 'SQLite', 'Responses API', 'RAG', 'Tool Calling', 'Docker'],
    decisions: [
      { title: '검색을 모델의 도구로 연결', description: 'search_knowledge 함수 호출을 처리하는 루프와 최대 반복 횟수를 구성했습니다.' },
      { title: '세션별 요청 순서와 수명 관리', description: '세션별 요청 직렬화와 TTL 기반 비활성 세션 정리를 구현했습니다.' },
      { title: '저장된 대화로 연결 실패 복구', description: 'previous_response_id 연결이 실패하면 최근 저장 메시지로 문맥을 재구성하도록 설계했습니다.' },
    ],
    checks: [{ title: '모의 API 기반 테스트 6개 기록', description: '개발 현황 문서 기준 세션·오류·다중 턴·검색·도구 루프를 모의 Responses·임베딩 API로 검증했습니다.' }],
    scope: '로컬 MVP 구현 문서 기준입니다. 실제 OpenAI API 호출, 검색 품질의 정량 평가와 고객 환경 운영은 검증 전입니다.',
    visualCaption: '지식 검색과 대화 저장 · 구현 구조도',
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
      { name: 'Bro · PlayPlanet', projectId: 'playplanet', description: '체육관 탐색·상담과 상점 앱의 PASS 인증·QR/NFC 결제·WebView 연동을 개발했습니다.' },
    ],
  },
  {
    company: '레오소프트', role: '풀스택 개발자', start: '2024-02', end: '2024-12',
    focus: '다국어 콘텐츠 서비스와 골프 레슨 예약 서비스의 웹·API·앱을 개발했습니다.',
    work: [
      { name: 'AboutKorea', projectId: 'aboutkorea', description: '다국어 서비스 기획부터 배포까지 주도하고 Next.js 화면과 Node.js API를 설계·구현했습니다.' },
      { name: '골프링 · 우링', projectId: 'golfring', description: '예약·알림·OCR과 위치 추적·지오펜싱, Python 데이터 수집·적재 기능을 개발했습니다.' },
      { name: '물류 · 커머스', projectId: 'yukhoe', description: '육회한연어 관리자 앱·Google Vision OCR과 DuRep 웹·앱·Cafe24 연동을 개발했습니다.' },
    ],
  },
  {
    company: '마이스허브', role: '소프트웨어 엔지니어', start: '2021-10', end: '2024-02',
    focus: '전시·상담회 운영에 필요한 결제와 전시 플랫폼, 사내 도구를 개발했습니다.',
    work: [
      { name: '결제 · CRM', projectId: 'mice-payment', description: '티켓·PG 결제·커머스 기능과 Flutter 관리자 앱의 기획·개발·배포에 참여했습니다.' },
      { name: '전시 플랫폼', projectId: 'mice-exhibition', description: 'Next.js·Spring Boot·MyBatis 기반 관리 기능을 개발하고 Vue 온라인 전시를 유지보수했습니다.' },
      { name: '사내 업무 도구', projectId: 'mice-internal', description: 'React·Redux 기반 사내 업무 도구 리뉴얼과 기능 개발을 맡았습니다.' },
    ],
  },
];

export const skillGroups = [
  { label: '웹', items: 'React · Next.js · TypeScript · Vue · Redux', projectId: 'timefit-web', evidence: '운영 SaaS·관리자 웹·기존 서비스 개선' },
  { label: '모바일', items: 'Flutter · Dart · Bloc · Provider · WebView', projectId: 'playplanet', evidence: '관리자 앱·인증·결제·웹 연동' },
  { label: '서버·데이터', items: 'Python · FastAPI · Node.js · Supabase/PostgreSQL · SQLite · MySQL · Spring Boot · MyBatis', projectId: 'hankki', evidence: '모델 서버·API·저장·권한 경로' },
  { label: 'AI·외부 연동', items: 'GPT · Codex SDK · RAG · Tool Calling · Vision OCR · TTS', projectId: 'aboutkorea', evidence: '대화·검색·번역·음성·OCR' },
  { label: '배포·검증', items: 'Git · CI · Vercel · Docker · 회귀 테스트', projectId: 'timefit-web', evidence: '운영 수정·앱/서버 통합 검증' },
];

export const education = { school: '메이필드 호텔 전문학교', major: '서양조리학과 · 중퇴', period: '2016.03 – 2017.03' };
