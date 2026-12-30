import React from "react";
import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { SearchHeader } from "@/components/search-header";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument" });

const BASE_URL = "https://help.forg.to";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "forg Help Center",
    template: "%s | forg Help",
  },
  description:
    "Tutorials, guides, and support for forg.to — the community for indie hackers and builders who build in public.",
  keywords: ["forg help", "forg tutorials", "build in public", "indie hackers", "forg support", "forg.to"],
  authors: [{ name: "Forg", url: "https://forg.to" }],
  creator: "Forg",
  publisher: "Forg",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "forg Help Center",
    title: "forg Help Center",
    description:
      "Tutorials, guides, and support for forg.to — the community for indie hackers and builders who build in public.",
    images: [
      {
        url: "/forg-og-banner.png",
        width: 1200,
        height: 630,
        alt: "forg Help Center",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@forg_to",
    creator: "@whykislay",
    title: "forg Help Center",
    description:
      "Tutorials, guides, and support for forg.to — the community for indie hackers and builders who build in public.",
    images: ["/forg-og-banner.png"],
  },
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${bricolage.variable} ${instrument.variable} font-sans text-foreground bg-background antialiased text-[15px]`}>
        <SearchHeader />
        <div className="mx-auto flex w-full max-w-[1424px] px-6">
          <Sidebar className="scrollbar-quiet sticky top-28 hidden h-[calc(100vh-7rem)] w-64 shrink-0 overflow-y-auto py-8 lg:block" />
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
