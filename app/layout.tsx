import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CCNA 200-301 1일차",
  description:
    "허브·스위치·라우터, 충돌 도메인과 브로드캐스트 도메인, OSI 7계층과 캡슐화를 익히는 CCNA 1일차 교재.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
