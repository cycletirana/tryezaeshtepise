import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import { siteConfig } from "@/lib/siteConfig";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const ogImage = siteConfig.ogImage || siteConfig.heroPhoto;

export const metadata: Metadata = {
  ...(siteConfig.siteUrl && { metadataBase: new URL(siteConfig.siteUrl) }),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.businessName,
    type: "website",
    locale: "sq_AL",
    ...(ogImage && { images: [ogImage] }),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sq"
      className={`${playfair.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col font-sans antialiased text-stone-800 bg-white">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
