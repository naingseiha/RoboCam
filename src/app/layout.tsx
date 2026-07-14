import type { Metadata, Viewport } from "next";
import { Outfit, Koulen, Battambang } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { PWAProvider } from "@/components/layout/PWAProvider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const koulen = Koulen({
  variable: "--font-koulen",
  weight: "400",
  subsets: ["khmer"],
  display: "swap",
});

const battambang = Battambang({
  variable: "--font-battambang",
  weight: ["400", "700"],
  subsets: ["khmer"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RoboCam (Robot Cambodia) - Enterprise Robotics R&D & STEM Academy",
  description: "Cambodia's leading robotics research team & STEM training platform. Learn robotics from elementary to high school with interactive Web Simulator, Video Courses, Guideline E-Library, and School Network.",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0E1A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="km"
      className={`${outfit.variable} ${koulen.variable} ${battambang.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0A0E1A] text-[#F9FAFB] pwa-main-padding selection:bg-cyan-500/30 selection:text-cyan-200">
        <PWAProvider>
          <Header />
          <main className="flex-1 flex flex-col w-full">{children}</main>
          <Footer />
          <MobileNav />
        </PWAProvider>
      </body>
    </html>
  );
}
