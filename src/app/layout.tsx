import type { Metadata, Viewport } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";
import CopyGuard from "@/components/CopyGuard";

export const metadata: Metadata = {
  metadataBase: new URL("https://map.mugimaker.com"),
  // 구글 검색 결과에 옛 주소 대신 이 주소가 대표로 뜨게
  alternates: { canonical: "/" },
  applicationName: "무기제작소",
  title: "무기지도 | 1인 사업가의 사업 로드맵",
  description:
    "머릿속에만 맴돌던 내 사업을 한 장의 지도로. 흩어진 강점·상품·타겟·콘텐츠를 모아 지금 채울 칸과 다음 방향을 짚어줍니다.",
  openGraph: {
    siteName: "무기제작소",
    url: "https://map.mugimaker.com",
    title: "무기지도 | 1인 사업가의 사업 로드맵",
    description: "흩어진 내 사업을 한 장의 지도로 모아, 다음에 갈 방향을 짚어줍니다.",
    // 카톡·인스타 등에 링크를 붙였을 때 뜨는 공유 그림 (1200×630)
    images: [{ url: "/og-share.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-share.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#ECE6FB",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="font-sans">
        {/* 구글 검색 결과에 사이트 이름을 "무기제작소"로 보여주기 위한 정보 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "무기제작소", alternateName: "무기지도", url: "https://map.mugimaker.com" }),
          }}
        />
        <CopyGuard />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
