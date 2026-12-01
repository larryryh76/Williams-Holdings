import type { Metadata } from "next";
import { services } from "@/lib/services";
import { createPageMetadata } from "@/lib/metadata";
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
      <section className="light-atmosphere relative overflow-hidden pb-16 pt-[104px] sm:pb-20 lg:pb-24 lg:pt-[132px]">
        <div className="grain-overlay" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-40 top-20 h-[38rem] w-[38rem] rounded-full border border-forest-950/[0.08]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-40 h-[27rem] w-[27rem] rounded-full border border-forest-950/[0.06]"
          aria-hidden="true"
        />

        <div className="page-shell relative z-[2]">
          <Breadcrumbs items={[{ label: "Services" }]} className="mb-10 lg:mb-16" />

          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <Eyebrow>Services directory</Eyebrow>
              <h1 className="mt-6 max-w-[13ch] text-[clamp(3rem,7vw,6.6rem)] font-medium leading-[0.93] tracking-[-0.05em] text-forest-950">
                Eight capabilities.
                <br />
                <span className="serif-accent text-forest-700">One group.</span>
              </h1>
            </div>

            <div className="lg:col-span-4">
              <Reveal delay={0.1}>
                <p className="max-w-sm text-[15px] leading-[1.8] text-ink-soft sm:text-base">
                  From digital systems to customer experience, our services are
                  built to help people and organisations move forward. Choose a
                  capability to explore what it includes.
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <span className="font-serif text-[3.5rem] italic leading-none text-forest-700/80">
                    08
                  </span>
                  <span className="max-w-[8rem] text-[9px] font-semibold uppercase leading-[1.6] tracking-[0.18em] text-forest-800/60">
                    Service areas across the group
                  </span>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-forest-950/12 pt-5 text-[9px] uppercase tracking-[0.18em] text-forest-950/50 sm:flex-row">
            <span>Technology · Education · People · Recruitment · AI · Marketing · CX</span>
            <span>Explore the directory</span>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-cream-100">
        <div className="page-shell py-16 sm:py-20 lg:py-24">
          <SectionHeading
            eyebrow="01 / The directory"
            title={
              <>
                Where we can help.
              </>
            }
            intro="Each discipline has its own focus. Every engagement starts with understanding the problem you actually need to solve."
          />

          <div className="mt-12 grid gap-3 md:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 2) * 0.05} className="h-full">
                <ServiceCard
                  service={service}
                  variant="light"
                  className="min-h-[255px] sm:p-8"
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
            <a
              href="/contact"
              className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-900"
            >
              Talk to us
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-950/20 transition-all duration-500 group-hover:bg-forest-950 group-hover:text-cream-50">
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M4 12 12 4M5.5 4H12v6.5" />
                </svg>
              </span>
            </a>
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
