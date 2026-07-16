import type { Metadata } from "next";
import { Anton, Hanken_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  title: "Press & Bean — Loud coffee, flat white, no chill.",
  description:
    "Part café, part risograph studio. Bold brews, bolder posters and six things printed straight onto the day's menu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${hanken.variable}`}>
      <body className="antialiased font-[family-name:var(--font-hanken)] bg-[#f4eedd] text-[#141414]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
