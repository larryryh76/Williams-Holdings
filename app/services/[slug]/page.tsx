import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, serviceSlugs } from "@/lib/services";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig, socialProfiles } from "@/lib/site";
import { ServiceDetail } from "@/components/services/ServiceDetail";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {
      title: "Service not found",
    };
  }

  return createPageMetadata({
    title: service.title,
    description: `${service.tagline} ${service.shortDescription} Williams Holdings offers ${service.offers
      .slice(0, 3)
      .join(", ")
      .toLowerCase()} and more.`,
    path: `/services/${service.slug}`,
    keywords: [
      service.title,
      service.discipline,
      "Williams Holdings",
      "services",
    ],
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.tagline,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      sameAs: socialProfiles.map((profile) => profile.href),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ServiceDetail service={service} />
    </>
  );
}
