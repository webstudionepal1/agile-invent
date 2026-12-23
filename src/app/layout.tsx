import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Inter,
  Manrope,
  Plus_Jakarta_Sans,
  Geist_Mono,
} from "next/font/google";
import "./globals.css";
import { companyConfig } from "@/config/company";
import { getOrganizationSchema, getLocalBusinessSchema } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/footer/Footer";
import { ScrollProgress } from "@/components/animations/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(companyConfig.officialWebsite),
  title: {
    default: `${companyConfig.name} — ${companyConfig.tagline}`,
    template: `%s | ${companyConfig.name}`,
  },
  description: companyConfig.description,
  icons: {
    icon: [
      { url: "/brand/agile-invent-mark.png?v=3", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png" },
    ],
  },
  openGraph: {
    title: `${companyConfig.name} — ${companyConfig.tagline}`,
    description: companyConfig.description,
    url: companyConfig.officialWebsite,
    siteName: companyConfig.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${companyConfig.name} — ${companyConfig.tagline}`,
    description: companyConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = getOrganizationSchema();
  const localSchema = getLocalBusinessSchema();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${plusJakarta.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen flex flex-col bg-[#080B14] text-[#F7F9FC] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
        />
        <ScrollProgress />
        <Suspense fallback={<div className="h-18" />}>
          <Header />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
