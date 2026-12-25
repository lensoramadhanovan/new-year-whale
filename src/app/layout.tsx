import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "New Year Wish Wall",
  description: "Dinding harapan Tahun Baru interaktif real-time untuk layar LED dan pengunjung.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="font-sans antialiased bg-midnight text-slate-100">{children}</body>
    </html>
  );
}
