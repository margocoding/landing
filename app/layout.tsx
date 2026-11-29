import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Metrika } from "@/components/ui/Metrika";
import { SITE } from "@/data/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin", "cyrillic"], variable: "--font-mono-face", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.role}`, template: `%s — ${SITE.name}` },
  description: SITE.description,
  openGraph: { images: [{ url: "/images/danil-bashirov.jpg", width: 640, height: 640, alt: "Danil Bashirov" }] },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f4f0" },
    { media: "(prefers-color-scheme: dark)", color: "#111214" },
  ],
};

// Выставляет тему до первой отрисовки — без «вспышки»
const themeScript = `try{var a=["light","sand","dark","midnight"],t=localStorage.getItem("theme");if(a.indexOf(t)<0){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
      </head>
      <body>
        <a href="#main" className="skip-link">К содержимому</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Metrika />
      </body>
    </html>
  );
}
