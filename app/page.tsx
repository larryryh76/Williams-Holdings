import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyWilliams } from "@/components/home/WhyWilliams";
import { VisionSection } from "@/components/home/VisionSection";
import { GlobalOutlook } from "@/components/home/GlobalOutlook";
import { ClosingCTA } from "@/components/home/ClosingCTA";
import { createPageMetadata } from "@/lib/metadata";
import { hasConfiguredSiteUrl, siteConfig, siteUrl, socialProfiles } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title:
    "Williams Holdings — Building Businesses That Solve Real Human Problems",
  description: siteConfig.description,
  path: "/",
  keywords: [
    "Williams Holdings",
    "multi-sector business group",
    "technology",
    "training and education",
    "recruitment",
    "AI solutions",
    "business consultancy",
  ],
});

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  description: siteConfig.description,
  sameAs: socialProfiles.map((profile) => profile.href),
  ...(hasConfiguredSiteUrl
    ? {
        url: siteUrl,
        logo: `${siteUrl}/brand/williams-holdings-emblem.png`,
      }
    : {}),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  description: siteConfig.description,
  ...(hasConfiguredSiteUrl ? { url: siteUrl } : {}),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
        }}
      />
      <Hero />
      <Intro />
      <ServicesOverview />
      <WhyWilliams />
      <VisionSection />
      <GlobalOutlook />
      <ClosingCTA />
    </>
  );
}
