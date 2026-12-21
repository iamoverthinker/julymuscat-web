import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "칠월의 청포도 — 낯선 도시를 걷다 마주치는 역사의 흔적",
  description:
    "당신의 행복한 여행이 조금 더 의미 있는 여정이 될 수 있길 바라며 — 해외여행 중 우연히 만나는 역사의 흔적",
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
              <Link href="/">앱 안내</Link>
              <Link href="/privacy">개인정보 처리방침</Link>
              <Link href="/support">FAQ 및 오류신고</Link>
            </nav>
          </div>
        </header>

        <main className="container">{children}</main>

        <footer className="site-footer">
          <div className="footer-inner">
            <span>JULY MUSCAT · Overseas Korean Historical Sites</span>
            <div>
              <Link href="/privacy">개인정보 처리방침</Link>
              {" · "}
              <Link href="/support">FAQ 및 오류신고</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}