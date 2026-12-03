import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Service } from "@/lib/services";
import { getServicePhotography } from "@/lib/photography";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ServiceIcon } from "./ServiceIcon";

type ServiceHeroProps = {
  service: Service;
};

export function ServiceHero({ service }: ServiceHeroProps) {
  const contactLink = `/contact?service=${service.slug}&intent=${service.intent}`;
  const photography = getServicePhotography(service.slug);
  const imageFirst = Number(service.number) % 2 === 0;

  return (
    <section
      className="dark-atmosphere relative overflow-hidden pb-16 pt-[104px] text-cream-100 sm:pb-20 lg:pb-24 lg:pt-[128px]"
      style={{ "--accent": service.accent } as CSSProperties}
      aria-labelledby={`service-${service.slug}-heading`}
    >
      <div className="grain-overlay-dark" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background: `radial-gradient(46% 55% at 78% 34%, ${service.accent}22 0%, transparent 68%)`,
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cream-100/10 to-transparent"
        aria-hidden="true"
      />

      <div className="page-shell relative z-[2]">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
          tone="light"
          className="mb-10 lg:mb-16"
        />

        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
          <div
            className={`flex flex-col justify-between lg:col-span-6 ${
              imageFirst ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <div>
              <Eyebrow tone="light">
                Service {service.number} <span className="mx-1 opacity-40">/</span>{" "}
                {service.discipline}
              </Eyebrow>

              <h1
                id={`service-${service.slug}-heading`}
                className="mt-6 max-w-[13ch] text-[clamp(2.9rem,5.8vw,5.6rem)] font-medium leading-[0.94] tracking-[-0.052em]"
              >
                {service.title}
              </h1>

              <p
                className="mt-6 max-w-[31rem] font-serif text-[clamp(1.45rem,2.2vw,2.1rem)] italic leading-[1.22] tracking-[-0.015em]"
                style={{ color: service.accent }}
              >
                {service.tagline}
              </p>

              <p className="mt-5 max-w-[30rem] text-[14.5px] leading-[1.78] text-sage-200/70">
                {service.shortDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href={contactLink} variant="light">
                  Talk to Us
                </Button>
                <Button href="#what-it-is" variant="outline-light">
                  See what&apos;s included
                </Button>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-cream-100/15 pt-5 text-[9px] uppercase tracking-[0.18em] text-sage-300/55">
              <span className="flex items-center gap-2">
                <ServiceIcon
                  motif={service.motif}
                  className="h-3.5 w-3.5"
                  strokeWidth={1.4}
                />
                {service.discipline}
              </span>
              <span>Service {service.number} of 08</span>
            </div>
          </div>

          <div
            className={`relative min-h-[340px] sm:min-h-[430px] lg:col-span-6 lg:min-h-[580px] ${
              imageFirst ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <div className="relative h-full min-h-[340px] overflow-hidden border border-cream-100/15 sm:min-h-[430px] lg:min-h-[580px]">
              <Image
                src={photography.hero.src}
                alt={photography.hero.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
                style={{
                  objectPosition:
                    photography.heroPosition ?? photography.hero.position,
                }}
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,18,12,0.86)_0%,rgba(7,18,12,0.08)_46%,rgba(7,18,12,0.16)_100%)]"
                aria-hidden="true"
              />
              <div className="grain-overlay-dark" aria-hidden="true" />

              <span
                className="absolute -bottom-5 left-4 font-serif text-[6rem] italic leading-none text-cream-100/30 sm:text-[7rem]"
                aria-hidden="true"
              >
                {service.number}
              </span>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-sage-200/80">
                    Williams Holdings · Services
                  </p>
                  <p className="mt-1 font-serif text-[1.3rem] italic leading-tight text-cream-50">
                    {service.discipline}
                  </p>
                </div>
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream-100/30 bg-forest-950/25 backdrop-blur-sm"
                  style={{ color: service.accent }}
                  aria-hidden="true"
                >
                  <ServiceIcon motif={service.motif} className="h-5 w-5" />
                </span>
              </div>
            </div>

            <a
              href="#what-it-is"
              className="group absolute -bottom-4 right-4 z-[2] inline-flex items-center gap-2 border border-cream-100/25 bg-forest-950/85 px-4 py-2.5 text-[8px] font-semibold uppercase tracking-[0.17em] text-cream-100/75 backdrop-blur-md transition-colors hover:text-cream-50 sm:right-6"
            >
              Explore this service
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-500 group-hover:translate-y-0.5"
                strokeWidth={1.6}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
