import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { createPageMetadata } from "@/lib/metadata";
import { sitePhotos } from "@/lib/photography";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = createPageMetadata({
  title: "Services",
  description:
    "Explore the eight Williams Holdings service areas: technology, training and education, mentorship, recruitment, AI, social media, business consultancy and customer service.",
  path: "/services",
  keywords: [
    "Williams Holdings services",
    "technology services",
    "training and education",
    "recruitment agency",
    "AI solutions",
    "business consultancy",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-950 text-cream-100">
        <div className="grain-overlay-dark" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-44 top-1/4 h-[40rem] w-[40rem] rounded-full border border-cream-100/[0.07]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-1/4 h-[31rem] w-[31rem] rounded-full border border-cream-100/[0.05]"
          aria-hidden="true"
        />

        <div className="page-shell relative z-[2] pb-14 pt-[104px] sm:pb-16 lg:pb-20 lg:pt-[132px]">
          <Breadcrumbs
            items={[{ label: "Services" }]}
            tone="light"
            className="mb-10 lg:mb-14"
          />

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <Eyebrow tone="light">Services directory</Eyebrow>
              <h1 className="mt-6 max-w-[11ch] text-[clamp(3rem,6.4vw,6.1rem)] font-medium leading-[0.93] tracking-[-0.05em]">
                Eight capabilities.
                <br />
                <span className="serif-accent text-sage-300">One group.</span>
              </h1>
              <p className="mt-7 max-w-md text-[15px] leading-[1.8] text-sage-200/75 sm:text-base">
                From digital systems to customer experience, our services are
                built to help people and organisations move forward. Choose a
                capability to explore what it includes.
              </p>
              <a
                href="#directory"
                className="group mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream-100/75 transition-colors hover:text-cream-50"
              >
                Explore the directory
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream-100/25 transition-all duration-500 group-hover:border-cream-100/60 group-hover:bg-cream-100/10">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </a>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <Reveal delay={0.1}>
                <figure className="relative overflow-hidden border border-cream-100/15">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={sitePhotos.servicesHero.src}
                      alt={sitePhotos.servicesHero.alt}
                      fill
                      loading="eager"
                      fetchPriority="high"
                      sizes="(max-width: 1023px) 100vw, 42vw"
                      className="object-cover"
                      style={{ objectPosition: sitePhotos.servicesHero.position }}
                    />
                    <div
                      className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,18,12,0.78)_0%,rgba(7,18,12,0.04)_44%,transparent_70%)]"
                      aria-hidden="true"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                      <div>
                        <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-sage-200/80">
                          Williams Holdings
                        </p>
                        <p className="mt-1 font-serif text-[1.3rem] italic text-cream-50">
                          One group, eight disciplines
                        </p>
                      </div>
                      <span className="font-serif text-[3.4rem] italic leading-none text-cream-100/50">
                        08
                      </span>
                    </figcaption>
                  </div>
                </figure>
              </Reveal>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-cream-100/15 pt-5 text-[9px] uppercase tracking-[0.18em] text-sage-300/50 sm:flex-row">
            <span>Technology · Education · People · Recruitment · AI · Marketing · CX</span>
            <span>Explore the directory</span>
          </div>
        </div>
      </section>

      <section id="directory" className="relative overflow-hidden bg-cream-100">
        <div className="page-shell py-16 sm:py-20 lg:py-24">
          <SectionHeading
            eyebrow="01 / The directory"
            title={<>Where we can help.</>}
            intro="Each discipline has its own focus. Every engagement starts with understanding the problem you actually need to solve."
          />

          <div className="mt-12 grid gap-3 md:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 2) * 0.05} className="h-full">
                <ServiceCard
                  service={service}
                  variant="light"
                  className="min-h-[400px] sm:min-h-[440px]"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-forest-950/10 bg-[#e9ecdf]">
        <div className="page-shell py-14 sm:py-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-700">
                Not sure where to start?
              </p>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">
                Tell us what you are trying to achieve. We will help you identify
                the right place to begin.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-900"
            >
              Talk to us
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-950/20 transition-all duration-500 group-hover:bg-forest-950 group-hover:text-cream-50">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="02 / Next step"
        title={
          <>
            Ready to move something{" "}
            <span className="serif-accent text-sage-300">forward?</span>
          </>
        }
        description="Let's talk about how Williams Holdings can help."
        buttonLabel="Contact Us"
      />
    </>
  );
}
