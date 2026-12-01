import type { Metadata } from "next";
import { hasConfiguredSiteUrl, siteConfig, siteUrl } from "@/lib/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

const socialImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Williams Holdings — building businesses that solve real human problems.",
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: hasConfiguredSiteUrl
      ? {
          canonical: path,
        }
      : undefined,
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: hasConfiguredSiteUrl ? `${siteUrl}${path}` : undefined,
      siteName: siteConfig.name,
      title,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage.url],
    },
  };
}
