import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { FontSizeProvider } from "@/context/FontSizeContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vijesti – Informativni portal",
  description:
    "Najnovije vijesti iz Bosne i Hercegovine, Balkana i svijeta. Sport, ekonomija, tehnologija i više.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bs" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-bg-gray">
        <FontSizeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </FontSizeProvider>
      </body>
    </html>
  );
}
