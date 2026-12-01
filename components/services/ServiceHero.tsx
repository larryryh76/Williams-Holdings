import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Service } from "@/lib/services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ServiceIcon } from "./ServiceIcon";
import { ServiceMotif } from "./ServiceMotif";

type ServiceHeroProps = {
  service: Service;
};

export function ServiceHero({ service }: ServiceHeroProps) {
  const contactLink = `/contact?service=${service.slug}&intent=${service.intent}`;

  return (
    <section
      className="dark-atmosphere relative overflow-hidden pb-16 pt-[104px] text-cream-100 sm:pb-20 lg:pb-24 lg:pt-[128px]"
      style={{ "--accent": service.accent } as CSSProperties}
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

        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow tone="light">
              Service {service.number} <span className="mx-1 opacity-40">/</span>{" "}
              {service.discipline}
            </Eyebrow>

            <h1 className="mt-6 max-w-[14ch] text-[clamp(3.1rem,7.2vw,6.7rem)] font-medium leading-[0.93] tracking-[-0.052em]">
              {service.title}
            </h1>

            <p
              className="mt-7 max-w-[34rem] font-serif text-[clamp(1.5rem,2.5vw,2.3rem)] italic leading-[1.2] tracking-[-0.015em]"
              style={{ color: service.accent }}
            >
              {service.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href={contactLink} variant="light">
                Talk to Us
              </Button>
              <Button href="#what-it-is" variant="outline-light">
                See what&apos;s included
              </Button>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[440px]">
              <div className="absolute inset-0 rounded-full border border-cream-100/15" aria-hidden="true" />
              <div
                className="rotating-orbit absolute inset-[5%] rounded-full border border-dashed border-cream-100/20"
                aria-hidden="true"
              />
              <div className="absolute inset-[13%] rounded-full border border-cream-100/[0.09]" aria-hidden="true" />
              <div className="absolute inset-[20%] rounded-full border border-cream-100/10 bg-white/[0.025] backdrop-blur-[2px]" aria-hidden="true" />
              <div
                className="absolute inset-[25%] opacity-90"
                style={{ color: service.accent }}
                aria-hidden="true"
              >
                <ServiceMotif motif={service.motif} />
              </div>

              <span
                className="absolute -left-1 top-4 font-serif text-[4.5rem] italic leading-none text-cream-100/20 sm:text-[5.5rem]"
                aria-hidden="true"
              >
                {service.number}
              </span>
              <span className="absolute bottom-1 right-5 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-sage-300/65">
                <ServiceIcon
                  motif={service.motif}
                  className="h-3.5 w-3.5"
                  strokeWidth={1.4}
                />
                {service.discipline}
              </span>
              <span className="absolute left-5 top-1/2 hidden -translate-y-1/2 origin-left -rotate-90 text-[8px] font-semibold uppercase tracking-[0.24em] text-cream-100/25 sm:block">
                Williams Holdings · Services
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-cream-100/12 pt-5 text-[9px] uppercase tracking-[0.18em] text-sage-300/55 sm:mt-20">
          <span>Service {service.number} of 08</span>
          <a
            href="#what-it-is"
            className="group inline-flex items-center gap-2 text-cream-100/65 transition-colors hover:text-cream-50"
          >
            Explore this service
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-500 group-hover:translate-y-0.5"
              strokeWidth={1.6}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
