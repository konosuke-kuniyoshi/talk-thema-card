import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import LanguageSwitcher from "./components/LanguageSwitcher";
import { I18nProvider } from "./lib/i18n";
import { SITE_NAME, SITE_URL } from "./lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: "会話が弾むトークテーマカード｜会話のきっかけに",
  description: "日常・趣味・仕事などの話題が見つかるトークテーマカード。シーンに合わせてカードを選び、友達や家族との会話を楽しめます。オフラインでも遊べます。",
  applicationName: SITE_NAME,
  keywords: [
    "トークテーマカード",
    "会話テーマ",
    "話題カード",
    "会話ゲーム",
    "話題作り",
    "アイスブレイク",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "/",
    siteName: SITE_NAME,
    title: "会話が弾むトークテーマカード｜会話のきっかけに",
    description: "日常・趣味・仕事などの話題が見つかるトークテーマカード。シーンに合わせてカードを選び、友達や家族との会話を楽しめます。オフラインでも遊べます。",
    images: [
      {
        url: "/back_ground_talk.png",
        width: 1920,
        height: 1080,
        alt: "トークテーマカードの背景",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "会話が弾むトークテーマカード｜会話のきっかけに",
    description: "日常・趣味・仕事などの話題が見つかるトークテーマカード。シーンに合わせてカードを選び、友達や家族との会話を楽しめます。オフラインでも遊べます。",
    images: ["/back_ground_talk.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.svg",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans bg-gray-50 min-h-screen flex flex-col`}>
        <I18nProvider>
          <LanguageSwitcher />
          {children}
        </I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
