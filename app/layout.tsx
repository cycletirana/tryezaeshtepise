import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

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

export const metadata: Metadata = {
  title: "Tryeza e Shtëpisë — Restorant Tradicional Shqiptar, Tiranë",
  description:
    "Restorant i vogël dhe i ngrohtë në zemër të Tiranës. Gjellë tradicionale shqiptare, çdo ditë i freskët.",
  keywords: ["restorant", "shqiptar", "tiranë", "gjellë", "tryeza shtëpisë"],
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
