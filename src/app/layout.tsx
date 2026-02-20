import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portofolio - Zayyan",
  description:
    "Back-End Developer & Data Enthusiast — Software Engineering student at Universitas Gadjah Mada",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased`}
      >
        <ThemeProvider>
          <div className="mesh-gradient" aria-hidden="true" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
