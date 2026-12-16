import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "칠월의 청포도 — 낯선 도시를 걷다 마주치는 역사의 흔적",
  description:
    "즐겁고 행복한 당신의 세계여행이 조금 더 의미있는 여정이 될 수 있도록 - 여행 중 우연히 만나는 역사의 흔적",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="brand">
              칠월의 청포도
            </Link>
            <nav className="nav-links">
              <Link href="/">앱 소개</Link>
              <Link href="/privacy">개인정보 처리방침</Link>
              <Link href="/support">문의 및 제보</Link>
            </nav>
          </div>
        </header>

        <main className="container">{children}</main>

        <footer className="site-footer">
          <div className="footer-inner">
            <span>JULY MUSCAT · Historical Places In Overseas</span>
            <div>
              <Link href="/privacy">개인정보 처리방침</Link>
              {" · "}
              <Link href="/support">문의 및 오류 제보</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}