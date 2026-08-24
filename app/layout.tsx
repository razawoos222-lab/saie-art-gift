import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import { CartProvider } from "../components/CartContext";
import { SiteContentProvider } from "../components/SiteContentContext";
import "./globals.css";

const sans = Noto_Sans_KR({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const serif = Noto_Serif_KR({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://moaart.pages.dev"),
  title: "차화 디자인 스튜디오 with MOA | 전시를 위한 꽃과 공간 디자인",
  description: "MOA 모바일 초대장에서 연결되는 차화 디자인 스튜디오의 전시 공간 플라워 디자인 서비스",
  openGraph: {
    title: "차화 디자인 스튜디오 with MOA",
    description: "작가와 갤러리의 전시 장면에 어울리는 꽃과 공간 디자인을 만나보세요.",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className={`${sans.variable} ${serif.variable}`}>
        <SiteContentProvider>
          <CartProvider>{children}</CartProvider>
        </SiteContentProvider>
      </body>
    </html>
  );
}
