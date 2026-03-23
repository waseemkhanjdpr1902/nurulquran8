import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NurulQuran — Quran, Hadith, Duas & Azkar",
  description: "Your complete Islamic companion. Read the Noble Quran, explore 6 Hadith books, learn daily Duas, Azkar, and Islamic lessons — all in one beautiful platform.",
  keywords: ["Quran","Hadith","Duas","Azkar","Islamic","Muslim","Surah","Tafsir","Daily Dua","Morning Azkar"],
  robots: "index, follow",
  openGraph: {
    title: "NurulQuran — Quran, Hadith, Duas & Azkar",
    description: "Your complete Islamic companion — Quran, Hadith, Duas, Azkar, and lessons.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0b0f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
