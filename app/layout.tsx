import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { hasConfiguredSiteUrl, siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Williams Holdings — Building Businesses That Solve Real Human Problems",
    template: "%s | Williams Holdings",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Williams Holdings",
    "multi-sector business group",
    "technology solutions",
    "training and education",
    "recruitment and staffing",
    "AI solutions",
    "social media management",
    "business consultancy",
    "customer service solutions",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Business",
  alternates: hasConfiguredSiteUrl
    ? {
        canonical: "/",
      }
    : undefined,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: hasConfiguredSiteUrl ? siteUrl : undefined,
    siteName: siteConfig.name,
    title:
      "Williams Holdings — Building Businesses That Solve Real Human Problems",
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Williams Holdings — a multi-sector business group.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Williams Holdings — Building Businesses That Solve Real Human Problems",
    description: siteConfig.description,
    images: ["/opengraph-image.jpg"],
  },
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
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f3ea",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="top">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
