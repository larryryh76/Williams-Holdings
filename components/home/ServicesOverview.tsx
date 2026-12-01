import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";

export function ServicesOverview() {
  return (
    <section
      id="services"
      className="dark-atmosphere relative overflow-hidden py-20 text-cream-100 sm:py-24 lg:py-32"
    >
      <div className="grain-overlay-dark" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cream-100/15 to-transparent" />
      <div
        className="pointer-events-none absolute -left-52 bottom-0 h-[36rem] w-[36rem] rounded-full border border-cream-100/[0.05]"
        aria-hidden="true"
      />

      <div className="page-shell relative z-[2]">
        <SectionHeading
          eyebrow="02 / What we do"
          tone="light"
          title={
            <>
              Eight services.
              <br />
              <span className="serif-accent text-sage-300">One shared purpose.</span>
            </>
          }
          intro="Practical capability across the sectors that move people and organisations forward. Each service can stand alone — together, they cover more."
          action={
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream-100/75 transition-colors hover:text-cream-50"
            >
              View all services
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream-100/20 transition-all duration-500 group-hover:border-cream-100/60 group-hover:bg-cream-100/10">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </Link>
          }
        />

        <div className="mt-14 grid gap-3 sm:mt-16 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 4) * 0.055} className="h-full">
              <ServiceCard service={service} variant="dark" />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-cream-100/10 pt-6 text-[10px] uppercase tracking-[0.17em] text-cream-100/45 sm:flex-row sm:items-center">
            <p>One group. Eight disciplines. Built around real needs.</p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-cream-100/70 transition-colors hover:text-cream-50"
            >
              Tell us what you need
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.6}
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
