import type { Metadata } from 'next';
import Link from 'next/link';
import './site.css';

export const metadata: Metadata = {
  title: { default: '임성환 | 풀스택·AX 개발자', template: '%s | 임성환' },
  description: '웹·모바일·Python AX 서버와 GPT/Codex SDK·통신을 개발하고 자체 서버 구축·실행·검증·배포까지 맡는 풀스택·AX 개발자 임성환의 포트폴리오와 이력서.',
  metadataBase: new URL('https://marko-pro.vercel.app'),
  openGraph: { type: 'website', locale: 'ko_KR', siteName: '임성환 · 풀스택·AX 개발자', title: '임성환 | 풀스택·AX 개발자', description: '앱·GPT SDK·Python AX 서버·통신과 자체 서버 구축·실행을 직접 담당한 AX 풀스택 개발 포트폴리오.' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <a className="skip-link" href="#main">본문으로 건너뛰기</a>
        <header className="site-header">
          <div className="site-width nav-row">
            <Link href="/" className="site-brand"><span aria-hidden="true">SH</span>임성환</Link>
            <nav aria-label="메인 메뉴">
              <Link href="/#work">프로젝트</Link>
              <Link href="/#about">경력</Link>
              <Link href="/#skills">기술</Link>
              <Link href="/#contact">연락처</Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
