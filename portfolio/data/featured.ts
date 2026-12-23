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
  lifecycle?: { title: string; description: string }[];
  modules?: { name: string; description: string; items: string[] }[];
  engineering?: {
    title: string;
    intro: string;
    areas: { name: string; description: string; items: string[] }[];
    code: { href: string; label: string };
  };
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  link?: { href: string; label: string };
}

const caseDetails: ProjectCase[] = [
  {
    id: 'timefit-ax',
    name: 'TimeFit AX',
    company: '레오핏테크',
    subtitle: '앱·GPT SDK·AX 서버 구축과 통신을 직접 개발',
    kind: 'AX 풀스택·서버 구축',
    category: 'AI·자동화',
    summary: '대화형 업무 기획부터 Flutter 앱, Python AX 서버, GPT·Codex SDK 연동, 자체 서버 구축·실행과 앱↔서버↔모델 통신까지 직접 개발했습니다. 요청·응답 추적과 대화 저장·복원을 연결하고 실제 모델 응답을 검증했습니다.',
    problem: '모바일의 업무 요청을 서버가 받아 모델에 전달하고, 응답을 다시 앱에 표시해야 했습니다. 앱의 전송 상태, 서버 실행 환경, 모델 세션과 대화 이력을 함께 다뤄야 하나의 제품 흐름을 완성할 수 있었습니다.',
    role: 'AX 풀스택 개발자로서 Flutter 앱·Python 서버 개발, GPT SDK와 Codex SDK 어댑터, HTTP·WebSocket 통신, 자체 서버 구축·직접 기동, 컨테이너·배포 환경 구성과 통합 검증을 담당했습니다.',
    outcome: '앱·SDK·서버 구축·통신 개발 / 실제 응답·대화 복원 검증',
    flow: ['Flutter 앱 · 전송 대기열', 'Python AX 서버 · HTTP/WS', 'GPT · Codex SDK · 모델 응답', '서버 응답 → 앱 표시·저장·복원'],
    architecture: 'Flutter의 입력·전송 대기열을 Python·FastAPI/Uvicorn 서버의 HTTP·WebSocket 계약에 연결했습니다. 서버의 컨트롤러·서비스·저장소·모델 제공자 계층을 나누고, OpenAI Python SDK와 Node.js Codex SDK 어댑터를 각각 구현했습니다. 요청 ID·대화 문맥을 전달하고 완료 응답을 앱으로 반환하며, 로컬 저장·재조회로 대화를 복원하도록 구성했습니다. Docker/Compose 기반 자체 서버를 직접 구축·실행하고 상태 확인·주소 관리·배포 도구를 개발했습니다.',
    tech: ['Flutter', 'Python·FastAPI', 'GPT·Codex SDK', 'Dart', 'Uvicorn', 'Node.js', 'HTTP·WebSocket', 'SSE', 'SQLite·Drift', 'Docker·Compose', 'GitHub Actions'],
    engineering: {
      title: '앱부터 SDK·서버 구축·통신까지 직접 개발.',
      intro: '서버를 직접 구축하고 실행했으며, 모바일 요청이 서버와 모델을 거쳐 답변으로 돌아오는 전체 흐름을 개발했습니다. 화면·서버 코드·실행 환경·통신·저장을 함께 담당한 AX 풀스택 사례입니다.',
      areas: [
        { name: 'AX 기획·시스템 설계', description: '대화형 업무를 앱·서버·모델의 책임으로 구체화.', items: ['사용자 입력·전송·처리·완료 흐름', '컨트롤러·서비스·저장소·제공자 계층 분리', '기존 운영 웹과 앱·서버 저장소 및 배포 경계 분리'] },
        { name: 'Flutter 모바일 앱', description: '요청을 보내고 결과를 이어 보는 사용자 경험 구현.', items: ['채팅방·메시지·입력·전송 상태 화면', '로컬 전송 대기열과 서버 응답 표시', '앱 종료·재실행 후 대화 이력 복원'] },
        { name: 'Python AX 서버 개발', description: '모바일 요청 수신부터 모델 응답 반환까지 직접 구현.', items: ['FastAPI·Uvicorn 서버와 HTTP·WebSocket 경로', '입력 검증·요청 ID·대화 문맥 처리', '상태 확인·오류 분류·처리 결과 반환'] },
        { name: 'GPT·Codex SDK 연동', description: '서버의 모델 호출을 SDK 어댑터로 구성.', items: ['OpenAI Python SDK 요청·응답 및 SSE 처리', 'Node.js @openai/codex-sdk 실행 어댑터', '모델 세션·문맥·최종 완료·실패 상태 구분'] },
        { name: '앱↔서버↔모델 통신', description: '각 계층의 요청과 응답을 연결하고 흐름을 추적.', items: ['HTTP 왕복과 WebSocket 메시지 계약', '요청 ID로 대기열·서버 수신·앱 응답 대조', '타임아웃·취소·연결 상태와 중복 요청 경계'] },
        { name: '대화 저장·재조회·복원', description: '화면 상태와 모델 호출 상태를 구분해 관리.', items: ['SQLite 기반 서버 저장소·앱 로컬 이력', '전송 대기·완료·결과 불명 상태 구분', '복원 시 추가 모델 호출 없이 이전 대화 표시'] },
        { name: '자체 서버 구축·실행', description: '서버 코드를 실제 실행 환경에 올리는 작업까지 담당.', items: ['Docker·Compose·ARM64 실행 환경 구성', '이미지 빌드·직접 기동·상태 및 버전 확인', '컨테이너 재시작·설정·로그·프로세스 점검'] },
        { name: '배포 환경·통합 검증', description: '변경 코드와 실행 중인 서버를 확인할 수 있게 구성.', items: ['CI·컨테이너 검증과 배포·복구 도구 개발', 'HTTPS/WSS 연결·서비스 주소 등록·조회 구조', '실제 모델 응답·재실행 후 대화 복원 대조'] },
      ],
      code: { href: 'https://github.com/sh414lim/timefit-ax-server', label: 'AX 서버 소스 보기' },
    },
    checks: [
      { title: '실제 모델 응답 1건', description: '2026.12.17 검증 기록 기준, iPhone 16 Pro 시뮬레이터에서 앱·서버의 요청·응답 ID와 본문을 대조했습니다.' },
      { title: '앱 재실행 후 대화 복원', description: '추가 모델 호출 없이 이전 대화가 복원되는 것을 확인했습니다.' },
      { title: '자체 서버 직접 구축·기동', description: 'Docker/Compose 기반 서버 환경을 구성하고 서버를 직접 실행했습니다. HTTP 상태·버전, 로컬 WebSocket 응답과 컨테이너 재시작 후 응답을 점검했습니다.' },
    ],
    decisions: [
      { title: '앱·서버·모델의 책임 분리', description: '앱은 입력·전송 상태·대화 표시를, 직접 개발한 Python 서버는 입력 검증·모델 호출·응답 반환을 맡도록 설계했습니다.' },
      { title: '요청 ID를 통한 실제 왕복 추적', description: '전송 대기열·서버 수신·앱의 응답을 같은 요청 ID로 대조해 답변이 화면까지 도달했는지 확인했습니다.' },
      { title: '대화 복원과 모델 세션 분리', description: '저장된 대화의 복원과 모델 로그인·스레드 재개를 별도로 다뤄, 앱 재실행 때 모델을 다시 호출하지 않도록 확인했습니다.' },
    ],
    scope: '자체 서버 구축·실행, SDK·통신·저장·배포 도구 개발과 로컬·스테이징 통합 검증 사례입니다. 실제 모델 응답과 대화 복원은 해당 검증 환경 기준이며, 외부 고객 대상 상시 운영·운영 DB 연동·스토어 출시는 별도 단계입니다.',
    code: { href: 'https://github.com/sh414lim/timefit-ax_agent', label: 'Flutter 소스 보기' },
    image: { src: '/work/timefit-ax-staging.png', width: 890, height: 1808, alt: 'TimeFit AX 스테이징 앱의 홈과 추천 업무', caption: '2026.12.17 스테이징 홈 · 통합 검증 환경' },
  },
  {
    id: 'timefit-web',
    name: 'TimeFit SaaS',
    company: '레오핏테크',
    subtitle: '현장 답사에서 시작한 매장 운영 통합 SaaS',
    kind: '기획·설계·풀스택 개발',
    category: '웹·SaaS',
    summary: '현장 답사와 운영 요구 파악에서 출발해 근태·인사·급여·매출·지출·메뉴 원가·재고를 연결한 매장 운영 SaaS입니다. 제품 기획, UX·데이터·권한·API 설계, 전체 기능 구현과 검증·배포·운영 개선을 맡았습니다.',
    problem: '직원 일정·실제 근무·급여, POS 매출과 영수증·재료 원가가 따로 관리되어 업무를 반복 입력하고 대조해야 했습니다. 매장의 정책과 역할에 맞게 이 데이터를 하나의 운영 흐름으로 연결해야 했습니다.',
    role: '현장 답사·요구사항 정의부터 기능 기획, 화면·데이터·권한·API 설계, 관리자·직원·태블릿 기능 개발, 테스트·배포와 운영 피드백 반영까지 전 과정을 담당했습니다.',
    outcome: '현장 답사 → 기획·설계 → 운영 SaaS 개발',
    flow: ['관리자 · 직원 · 매장 태블릿', '근태·급여·매출·원가 업무', 'Supabase · POS · AX 연계'],
    architecture: 'React·Next.js 기반 관리자 웹·직원 화면·공용 태블릿을 서버 API와 연결하고 Supabase Auth·PostgreSQL·RLS·RPC·Storage로 사업장별 데이터를 관리합니다. 출퇴근·스케줄을 급여에, POS 매출·확정 지출·인건비를 운영손익에, 영수증·매입가·레시피·판매 정보를 메뉴 원가와 재고 업무에 연결했습니다.',
    tech: ['React', 'Next.js', 'JavaScript·TypeScript', 'Node.js', 'Supabase', 'PostgreSQL', 'RLS·RPC', 'AX·OCR', 'POS 연동', 'Vercel'],
    lifecycle: [
      { title: '현장 답사·업무 파악', description: '매장 현장의 근무·교대·정산 흐름과 사용자별 작업을 파악하고 제품이 해결할 문제를 정리했습니다.' },
      { title: '제품 기획·요구사항 정의', description: '관리자·부관리자·직원·태블릿의 사용 흐름과 기능 우선순위, 사업장별 운영 정책을 정의했습니다.' },
      { title: 'UX·아키텍처·DB 설계', description: '정보 구조와 화면, 조직·직원·근태·급여·재무·원가 데이터 모델, 권한과 API 경계를 설계했습니다.' },
      { title: '웹·업무 기능 구현', description: '근태·스케줄·휴가·급여부터 POS 매출·지출증빙·결산·메뉴 원가·재고까지 구현했습니다.' },
      { title: '역할별·현장 흐름 검증', description: '직원 등록부터 일정·출퇴근·승인·정산까지 관리자·직원·태블릿 시나리오와 데이터 정합성을 검증했습니다.' },
      { title: '배포·운영 피드백 반영', description: '운영 배포 후 사업장 정책·화면 사용성·오류 피드백을 반영하고 계산·저장·권한 경로를 지속 개선했습니다.' },
    ],
    modules: [
      { name: '사업장·직원·권한', description: '사업장 문맥과 직원·관리자의 역할을 연결하는 인사·운영 기반.', items: ['사업장 생성·초대·직원 등록·상세', '부서·파트·고용·급여 기준 관리', '총관리자·부관리자·직원 권한 분리'] },
      { name: '출퇴근·공용 태블릿', description: '실제 현장에서 기록한 출퇴근을 관리자 근태와 연결.', items: ['QR·매장 태블릿 출퇴근 흐름', '실제 근무·휴게시간·누락·정정', '중복 기록 방지·수정 이력'] },
      { name: '스케줄·교대 운영', description: '직원·파트·날짜별 근무 편성과 개인 일정 확인.', items: ['일간·주간·월간 스케줄', '복수 직원·날짜 일괄 등록·수정', '근무 형태·휴무·파트별 구분'] },
      { name: '휴가·연차', description: '신청과 승인을 스케줄·잔여일·운영 정책에 연결.', items: ['휴가·반차 신청·승인·반려', '연차 발생·사용·잔여 이력', '정기휴일·공휴일·대체휴무 정책'] },
      { name: '급여·명세서', description: '근태와 계약·사업장 정책을 바탕으로 정산 업무 구성.', items: ['시급·월급 등 급여 기준·근무 집계', '휴게·반올림·수당·공제·검토·확정', '급여대장·Excel·PDF 명세서·발급 이력'] },
      { name: 'POS 매출·메뉴 분석', description: '현장 매출을 기간·메뉴·사업장 단위로 분석.', items: ['Toss Place 매출 수집·조회', '기간별 매출·메뉴별 판매 비교', '완료 주문 단가·판매량·집계 시점 관리'] },
      { name: '영수증·AX 추출', description: '사진·파일에서 추출한 정보를 검토 가능한 업무 데이터로 전환.', items: ['영수증 업로드·원본 보관·AX 분석', '금액·날짜·품목 등 구조화·검증', '추출 결과 검토·확정·재처리·이력'] },
      { name: '지출·카드 대조', description: '지출 원장과 증빙·거래 후보를 함께 검토하는 업무.', items: ['지출 등록·분류·검색·내보내기', '카드 연결·동기화 어댑터·영수증 대조', '미증빙·미매칭·중복 확인·직원 제출'] },
      { name: '운영손익·결산', description: '매출·확정 지출·인건비를 같은 기준으로 집계.', items: ['일·주·월·연간 운영손익', '결산 스냅샷·마감·재오픈·감사 이력', 'CSV·인쇄·PDF 보고 흐름'] },
      { name: '메뉴·레시피·원가', description: '한끼의 개발 기능을 TimeFit 원가 업무로 통합.', items: ['메뉴·카테고리·레시피·재료 등록', '매입 단가·단위·수율 기반 원가 계산', '현장 매출액 기반 메뉴 단가·원가율 계산'] },
      { name: '매입·입고·재고', description: '원재료·발주처와 실제 입고·사용 이력을 연결.', items: ['재료·프렙·포장재·위치·발주처 관리', '매입 초안·입고·단가·가격 이력', '실사·조정·사용·폐기·이동·생산 원장'] },
      { name: '대시보드·운영 설정', description: '오늘 처리할 일과 매장별 정책·협업을 한 곳에 구성.', items: ['근태·승인 대기·매출·운영 요약', '운영 피드백·리뷰·컴플레인 업무', '근무·급여·휴가·권한·알림 설정'] },
    ],
    checks: [
      { title: '전체 업무 시나리오와 역할별 검증', description: '관리자·직원·매장 태블릿을 기준으로 직원 등록 → 근무 편성 → 출퇴근·휴가 → 급여·운영 조회 흐름과 사업장 데이터 격리를 검증했습니다.' },
      { title: '원가·매출 데이터 연결', description: '메뉴·재료·레시피 관리, 실제 완료 주문의 단가·판매량과 재료 소진·원가 계산을 연결하고 데이터 누락·단위·수율·가격 이력 경계를 다뤘습니다.' },
      { title: '운영 개선 사례: 급여 초안 저장 복구', description: '급여 저장 403 오류를 기존 권한 검증 RPC로 수정했습니다. 2026.12.17 기록 기준 신규 저장 회귀 6개를 포함한 375개 테스트 통과와 운영 반영을 확인했습니다.' },
    ],
    decisions: [
      { title: '현장 업무와 역할을 기준으로 화면 설계', description: '매장 관리자·부관리자·직원·공용 태블릿의 사용 맥락을 나누고, 자주 쓰는 일정·출퇴근·승인·정산 흐름을 중심으로 구성했습니다.' },
      { title: '사업장별 데이터·권한 경계', description: '조직·직원·근태·급여·재무·원가 데이터를 사업장으로 연결하고 RLS·서버 API·RPC에서 접근 범위와 변경 조건을 확인하도록 설계했습니다.' },
      { title: '운영 정책을 데이터와 설정으로 관리', description: '근무 형태·휴게·반올림·휴가·급여 기준을 사업장별 설정으로 다뤄 현장 정책 변경과 과거 기록의 관계를 분리했습니다.' },
      { title: '한끼 기능의 TimeFit 통합', description: '영수증 AX 추출·메뉴 레시피·원가·매출 기반 메뉴 단가 계산을 기존 사업장·증빙·매입·재고 문맥으로 연결했습니다.' },
    ],
    scope: '제품 전체의 기획·설계·구현과 운영 개선 사례입니다. 카드사 인증·발주처 자동 수집·자동 POS 재고 차감은 외부 제공자와 사업장별 활성화 조건을 구분하며, 구현된 연동 구조를 모든 사업장의 자동 운영으로 확대해 표현하지 않습니다.',
    visualCaption: 'TimeFit 전체 제품 · 사용자와 데이터 연결 구조',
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
    id: 'hankki', name: '한끼 → TimeFit', company: 'TimeFit 통합 기능', category: 'AI·자동화',
    subtitle: '영수증 AX 추출부터 메뉴 원가·단가 계산까지', kind: 'TimeFit 원가 기능으로 통합',
    summary: '영수증 업로드·AX 추출, 메뉴·레시피 등록, 원가 계산과 현장 매출액 기반 메뉴 단가 계산 기능을 개발했습니다. 한끼에서 만든 이 기능을 TimeFit의 원가·메뉴·재고 업무 흐름으로 통합했습니다.',
    problem: '영수증의 매입 정보, 메뉴별 레시피와 현장 매출이 분리되어 있으면 메뉴 원가와 단가를 계산할 때 자료를 반복 입력·대조해야 했습니다.',
    role: '영수증 업로드·AX 기반 정보 추출, 메뉴·레시피 관리, 원가·매출액 기반 메뉴 단가 계산을 개발하고 TimeFit으로 통합했습니다.',
    outcome: '영수증·레시피·원가·메뉴 단가 → TimeFit 통합',
    flow: ['영수증 업로드 · AX 추출', '메뉴·레시피 · 원가 계산', '현장 매출 · 메뉴 단가'],
    architecture: '업로드한 영수증에서 AX로 매입 정보를 추출하고 검토한 재료·단가를 메뉴 레시피와 연결합니다. 재료 사용량·단위·수율로 메뉴 원가를 계산하고 현장 매출액·판매 정보를 기준으로 메뉴 단가와 원가율을 산출합니다. 이후 기존 TimeFit의 사업장·지출증빙·매입·원가·재고 구조로 통합했습니다.',
    tech: ['AX 영수증 추출', 'OCR', '메뉴·레시피', '원가 계산', '매출 데이터', 'React', 'Supabase·PostgreSQL'],
    decisions: [
      { title: '영수증 추출을 실제 매입 데이터로 연결', description: '영수증 업로드와 AX 추출, 결과 검토·확정을 분리해 재료·단가의 근거를 관리했습니다.' },
      { title: '레시피를 기준으로 메뉴 원가 계산', description: '재료별 사용량·단위·매입가·수율을 메뉴 레시피에 연결하고 원가와 원가율을 계산했습니다.' },
      { title: '현장 매출액 기반 메뉴 단가 계산', description: '현장 매출액과 메뉴별 판매 정보를 연결해 메뉴 단가와 원가를 같은 업무 화면에서 비교·계산할 수 있게 구성했습니다.' },
      { title: 'TimeFit의 운영 데이터로 통합', description: '독립적으로 개발한 영수증·레시피·원가 기능을 기존 사업장 권한·증빙·매입·재고 문맥으로 연결했습니다.' },
    ],
    checks: [
      { title: '업로드 → 추출 → 레시피 → 계산', description: '영수증 AX 추출과 메뉴·레시피 등록, 원가·현장 매출 기반 단가 계산까지 연결한 개발 범위입니다.' },
      { title: 'TimeFit 원가·재고 기능으로 통합', description: '기존 영수증 분석 경로와 메뉴·재료 카탈로그, 매입가·가격 이력, 실제 판매 정보와 연결했습니다.' },
    ],
    scope: '한끼에서 개발한 영수증·레시피·원가·메뉴 단가 기능은 TimeFit의 원가·재고 업무 흐름에 통합해 관리합니다.',
    visualCaption: '한끼에서 TimeFit으로 · 영수증·레시피·매출 데이터 통합',
    link: { href: 'https://timefit-omega.vercel.app/costing', label: 'TimeFit 원가·재고 · 로그인 필요' },
  },
];

export const featured = ['timefit-web', 'timefit-ax', 'devgym', 'hankki'].map((id) => caseDetails.find((project) => project.id === id)!);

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
    focus: '운영 SaaS의 웹·앱과 Python AX 서버, GPT SDK 연동·통신·자체 서버 구축까지 담당합니다.',
    work: [
      { name: 'TimeFit AX', projectId: 'timefit-ax', description: 'Flutter 앱·Python 서버·GPT/Codex SDK·HTTP/WS 통신을 개발하고, 자체 서버 구축·기동과 컨테이너·배포 환경 구성을 담당했습니다.' },
      { name: 'TimeFit SaaS', projectId: 'timefit-web', description: '현장 답사·기획·설계부터 근태·급여·매출·지출·원가·재고 기능 구현, 검증·배포·운영 개선을 담당했습니다.' },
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
  { label: '서버·데이터', items: 'Python · FastAPI · Uvicorn · Node.js · HTTP/WebSocket · Supabase/PostgreSQL · SQLite · MySQL · Spring Boot · MyBatis', projectId: 'timefit-ax', evidence: 'AX 서버 직접 개발·구축·실행·앱 통신·대화 저장' },
  { label: 'AI·외부 연동', items: 'OpenAI Python SDK · Codex SDK · SSE · AX 영수증 추출 · Vision OCR · TTS', projectId: 'timefit-ax', evidence: 'GPT 모델 호출·세션·응답 처리 / OCR·영수증 구조화' },
  { label: '배포·검증', items: 'Git · GitHub Actions · Vercel · Docker/Compose · 회귀 테스트', projectId: 'timefit-ax', evidence: '자체 서버 기동·배포 도구·앱/SDK/서버 통합 검증' },
];

export const education = { school: '메이필드 호텔 전문학교', major: '서양조리학과 · 중퇴', period: '2016.03 – 2017.03' };
