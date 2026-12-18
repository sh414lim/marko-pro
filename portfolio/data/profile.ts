import type { Profile } from '@/types';

export const profile: Profile = {
  name: '임성환',
  nameEn: 'Lim Sunghwan',
  role: '풀스택·AX 개발자',
  age: 30,
  location: '서울시 강동구 천호동',
  email: 'sh414lim@gmail.com',
  phone: '010-9915-4724',
  intro:
    '현장 업무를 제품 요구사항으로 정리하고 화면·API·데이터 모델을 설계합니다. 웹·모바일·서버 구현부터 통합 검증, 운영 배포까지 맡습니다. 운영 기능은 기존 권한과 정책을 유지하며 개선하고, AI 기능은 실제 응답과 앱 재실행 후 상태 복원까지 확인합니다.',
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
