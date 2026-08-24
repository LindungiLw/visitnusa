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

const siteTitle = "VisitNusa — Jelajahi Kuliner Nusantara";
const siteDescription =
  "Peta interaktif kuliner khas 38 provinsi Indonesia. Temukan cita rasa autentik dari Aceh sampai Papua lewat peta, pencarian, dan cerita di balik setiap hidangan.";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s | VisitNusa",
  },
  description: siteDescription,
  keywords: [
    "kuliner nusantara",
    "makanan khas daerah",
    "peta kuliner indonesia",
    "wisata kuliner",
    "visitnusa",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "id_ID",
    siteName: "VisitNusa",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
