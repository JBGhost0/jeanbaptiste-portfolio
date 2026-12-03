import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jb = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jb" });

export const metadata: Metadata = {
  title: "Jean-Baptiste Mahougnon DADA | Technicien agronome & développeur web",
  description:
    "Portfolio de Jean-Baptiste Mahougnon DADA : technicien agronome en nutrition et transformation alimentaire, et développeur web.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${space.variable} ${inter.variable} ${jb.variable}`}>
      <body>{children}</body>
    </html>
  );
}
