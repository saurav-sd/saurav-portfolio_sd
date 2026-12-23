import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const title = `${profile.name} | ${profile.role}`;
const description =
  "Senior Frontend Engineer with 5+ years building scalable React and Next.js apps, visual workflow builders and multi-agent AI platforms.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  keywords: ["Saurav Daware", "Frontend Engineer", "React", "Next.js", "TypeScript", "AI Engineer", "Portfolio"],
  authors: [{ name: profile.name }],
  openGraph: { title, description, type: "website", url: profile.siteUrl, siteName: profile.name },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#08080b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${space.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
