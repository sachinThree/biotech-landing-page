import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Aetheris BioWorks | Engineering Life For What Comes Next",
  description:
    "Aetheris BioWorks combines computational protein design, autonomous cell circuit synthesis, and precision targeted delivery to build next-generation biological therapies.",
  keywords: [
    "Biotechnology",
    "Synthetic Biology",
    "Protein Design",
    "Cell Circuitry",
    "Gene Editing",
    "Computational Biology",
    "Lipid Nanoparticles",
    "Molecular Engineering",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#030806] text-slate-100 font-sans">
        {children}
      </body>
    </html>
  );
}
