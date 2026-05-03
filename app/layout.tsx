import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CourtFeeder | Smart Tennis Training",
  description: "Platform penyewaan mesin pelontar bola tenis dengan integrasi IoT.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} font-sans antialiased bg-off-white text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
