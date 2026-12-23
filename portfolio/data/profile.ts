import type { Profile } from '@/types';

export const profile: Profile = {
  name: '임성환',
  nameEn: 'Sung Hwan Lim',
  role: '풀스택·AX 개발자',
  age: 30,
  location: '서울시 강동구 천호동',
  email: 'sh414lim@gmail.com',
  phone: '010-9915-4724',
  intro:
    '2021년부터 운영 업무를 제품으로 구현해 왔습니다. React·Next.js·Flutter와 Python AX 서버, GPT/Codex SDK·앱 통신을 직접 개발하고 자체 서버 구축·실행·컨테이너·배포 환경을 구성했습니다. TimeFit SaaS는 현장 답사·기획·설계부터 근태·급여·매출·원가·재고 구현과 검증·배포를 담당했습니다.',
  careers: [
    {
      company: '주식회사 레오핏테크',
      role: '풀스택·AX 개발자',
      period: '2024.12 ~ 현재',
      duration: '재직 중',
      current: true,
    },
    {
      company: 'LeoSoft (레오소프트)',
      role: '풀스택 개발자',
      period: '2024.02 ~ 2024.12',
      duration: '10개월',
    },
    {
      company: 'MiceHub (마이스허브)',
      role: '소프트웨어 엔지니어',
      period: '2021.10 ~ 2024.02',
      duration: '2년 5개월',
    },
  ],
};
