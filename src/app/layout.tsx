import type { Metadata } from "next";
import { Playfair_Display, Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });
const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-cond" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Jean-Baptiste Mahougnon DADA | Technicien agronome & développeur web",
  description:
    "Portfolio de Jean-Baptiste Mahougnon DADA : technicien agronome en nutrition et transformation alimentaire, et développeur web. Projets, réalisations et expériences.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${cond.variable} ${inter.variable}`}>
      <head>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
