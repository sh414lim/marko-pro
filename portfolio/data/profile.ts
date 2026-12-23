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
    '2021년부터 운영 업무를 웹·모바일 제품으로 구현해 왔습니다. React·Next.js와 Flutter로 화면을 개발하고 Python·Node.js, 데이터베이스와 외부 API를 연결합니다. TimeFit은 현장 답사·제품 기획·설계부터 근태·급여·매출·지출·원가·재고 기능 개발과 검증·배포까지 맡았으며, AX 연동과 운영 피드백을 함께 반영했습니다.',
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
