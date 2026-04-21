import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const merriweather = Merriweather({
  weight: ["300", "400", "700", "900"],
  variable: "--font-merriweather",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Doctopia.in | Premium AI-Powered Medical Education",
  description: "A premium AI-powered medical education platform for NEET PG, FMGE, INI-CET, and future MBBS learning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${merriweather.variable} font-sans antialiased bg-[#f8f9fc] text-[#1a1a1a] h-screen overflow-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
