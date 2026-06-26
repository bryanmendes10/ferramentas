import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdSenseProvider } from "@/components/ads/AdSenseProvider";
import { AdSenseScript } from "@/components/ads/AdSenseScript";
import { AdHeader } from "@/components/ads/AdHeader";
import { AdFooter } from "@/components/ads/AdFooter";
import { siteConfig, adsenseConfig } from "@/lib/site-config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} - Calculadoras, Conversores e Geradores Grátis`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author }],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full`}>
      <head>
        {adsenseConfig.enabled && (
          <meta name="google-adsense-account" content={adsenseConfig.clientId} />
        )}
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 font-sans text-slate-900 antialiased">
        <AdSenseProvider>
          <AdSenseScript />
          <Header />
          <AdHeader />
          <main className="flex-1">{children}</main>
          <AdFooter />
          <Footer />
        </AdSenseProvider>
      </body>
    </html>
  );
}
