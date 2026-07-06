import type { Metadata } from "next";
import { Young_Serif, Karla } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import MotionProvider from "@/components/MotionProvider";
import { siteConfig } from "@/lib/siteConfig";

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin", "latin-ext"],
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
      className={`${youngSerif.variable} ${karla.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col font-sans antialiased text-pot bg-flour">
        <MotionProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
