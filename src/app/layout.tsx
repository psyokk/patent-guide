import type { Metadata, Viewport } from "next";
import { Noto_Serif_KR } from "next/font/google";
// 본문 글꼴: Pretendard (사용한 글자만 내려받는 동적 서브셋)
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

// 제목용 명조. 한글은 용량이 커서 미리 불러오지 않고 필요한 글자 조각만 받는다
const serif = Noto_Serif_KR({
  variable: "--font-serif-kr",
  weight: ["600", "700", "900"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  title: "내 아이디어, 특허 받을 수 있을까? | 특허 출원 가이드",
  description:
    "질문 8개에 답하면 내 아이디어에 맞는 보호 수단과 특허 요건별 점검 결과, 지금 해야 할 일을 알려주는 특허 출원 가이드",
  openGraph: {
    title: "내 아이디어, 특허 받을 수 있을까?",
    description: "질문 8개로 알아보는 특허 자가진단과 출원 절차",
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f2f4f7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${serif.variable} h-full`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
