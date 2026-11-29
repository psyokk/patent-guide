import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "내 아이디어, 특허 받을 수 있을까? | 특허 출원 인터랙티브 가이드",
  description:
    "몇 가지 질문에 답하면 내 아이디어에 맞는 보호 수단과 다음에 할 일을 알려주는 특허 출원 가이드",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
