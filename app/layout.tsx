import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pretendard = localFont({
  src: "../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
});

const title = "소예키즈 | AI 기반 유치원 예술교육 플랫폼";
const description = "놀이, 예술, AI 분석이 결합된 소예키즈 솔루션으로 우리 아이의 성장을 데이터로 확인하세요.";

export const metadata: Metadata = {
  metadataBase: new URL("https://tap2026.vercel.app"),
  title: {
    default: title,
    template: "%s | 소예키즈",
  },
  description,
  // VIP 내부 테스트 단계: 검색엔진 노출 차단. 정식 오픈 시 반드시 제거할 것.
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title,
    description,
    siteName: "소예키즈",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} ${pretendard.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
