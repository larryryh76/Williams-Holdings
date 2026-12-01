import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description:
    "Williams Holdings is a multi-sector business group focused on solving real human and organisational problems. Learn about our vision, mission and values.",
  path: "/about",
  keywords: [
    "About Williams Holdings",
    "multi-sector business group",
    "vision",
    "mission",
    "values",
  ],
});

const values = [
  {
    title: "Real impact",
    copy: "We focus on problems that matter.",
  },
  {
    title: "Opportunity",
    copy: "We help people and organisations move forward.",
  },
  {
    title: "Practicality",
    copy: "Our solutions are clear, useful and easy to apply.",
  },
  {
    title: "Excellence",
    copy: "We hold ourselves to high standards in everything we deliver.",
  },
  {
    title: "Integrity",
    copy: "We are honest, reliable and professional.",
  },
];

const words = ["Learn", "Earn", "Hire", "Grow", "Work better"];

export default function AboutPage() {
  return (
    <>
      <section className="dark-atmosphere relative overflow-hidden pb-16 pt-[104px] text-cream-100 sm:pb-20 lg:pb-24 lg:pt-[132px]">
        <div className="grain-overlay-dark" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-44 top-1/4 h-[40rem] w-[40rem] rounded-full border border-cream-100/[0.07]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-1/4 h-[31rem] w-[31rem] rounded-full border border-cream-100/[0.05]"
          aria-hidden="true"
        />
        <div className="world-map-light pointer-events-none absolute bottom-0 right-0 h-full w-[75%] opacity-[0.045]" aria-hidden="true" />

        <div className="page-shell relative z-[2]">
          <Breadcrumbs
            items={[{ label: "About Us" }]}
            tone="light"
            className="mb-10 lg:mb-16"
          />

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <Eyebrow tone="light">About Williams Holdings</Eyebrow>
              <h1 className="mt-6 max-w-[13ch] text-[clamp(3rem,6.8vw,6.4rem)] font-medium leading-[0.94] tracking-[-0.05em]">
                Built around{" "}
                <span className="serif-accent text-sage-300">real needs.</span>
              </h1>
              <p className="mt-7 max-w-xl text-[15px] leading-[1.8] text-sage-200/75 sm:text-base">
                A multi-sector business group focused on solving real human and
                organisational problems.
              </p>
            </div>

            <div className="relative flex justify-start lg:col-span-5 lg:justify-end">
              <div className="relative flex h-[230px] w-[230px] items-center justify-center sm:h-[280px] sm:w-[280px]">
                <div className="absolute inset-0 rounded-full border border-cream-100/15" aria-hidden="true" />
                <div className="absolute inset-5 rounded-full border border-cream-100/10" aria-hidden="true" />
                <div className="absolute inset-10 rounded-full border border-cream-100/[0.07]" aria-hidden="true" />
                <div className="flex h-[164px] w-[164px] items-center justify-center overflow-hidden rounded-full bg-cream-100 p-4 shadow-[0_32px_70px_-30px_rgba(0,0,0,0.8)] sm:h-[200px] sm:w-[200px] sm:p-5">
                  <Image
                    src="/brand/williams-holdings-emblem.png"
                    alt="Williams Holdings emblem"
                    width={534}
                    height={672}
                    sizes="200px"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <span className="absolute -bottom-2 right-0 rounded-full border border-cream-100/20 bg-forest-950 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-sage-300">
                  Multi-sector group
                </span>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-6 border-t border-cream-100/12 pt-6 text-[10px] uppercase tracking-[0.18em] text-sage-300/60 sm:grid-cols-3">
            <span>Global outlook</span>
            <span className="sm:text-center">Built for people &amp; organisations</span>
            <span className="sm:text-right">Eight integrated disciplines</span>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-cream-100">
        <div className="page-shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <Reveal>
                  <Eyebrow>01 / Who we are</Eyebrow>
                  <p className="mt-6 font-serif text-2xl italic leading-tight text-forest-700">
                    The best businesses are built around real needs.
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-8">
              <Reveal>
                <p className="max-w-[21ch] text-[clamp(2.1rem,4.3vw,3.8rem)] font-medium leading-[1.08] tracking-[-0.04em] text-ink">
                  Williams Holdings is a multi-sector business group focused on
                  solving real human and organisational problems.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="mt-8 grid gap-6 border-t border-forest-950/12 pt-8 sm:grid-cols-2">
                  <p className="text-[15px] leading-[1.8] text-ink-soft">
                    We believe the best businesses are built around real needs.
                    So we build solutions that help people learn, earn, hire,
                    grow and work better.
                  </p>
                  <div className="flex flex-wrap content-start gap-x-6 gap-y-3">
                    {words.map((word, index) => (
                      <span
                        key={word}
                        className="inline-flex items-baseline gap-2 text-sm text-forest-900"
                      >
                        <span className="font-serif text-[11px] italic text-forest-500">
                          0{index + 1}
                        </span>
                        {word}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#e9ecdf]">
        <div className="page-shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal>
              <article className="forest-panel relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden p-7 text-cream-100 sm:p-9">
                <div className="world-map-light pointer-events-none absolute inset-0 opacity-[0.09]" aria-hidden="true" />
                <div className="grain-overlay-dark" aria-hidden="true" />
                <div className="relative z-[1] flex items-center justify-between">
                  <Eyebrow tone="light">Our vision</Eyebrow>
                  <span className="font-serif text-sm italic text-sage-300/60">01</span>
                </div>
                <p className="relative z-[1] mt-16 max-w-lg font-serif text-[clamp(1.7rem,2.6vw,2.5rem)] italic leading-[1.2] tracking-[-0.015em]">
                  To build an empire of businesses that solve real human problems,
                  create opportunities and make life and work easier for people
                  and organisations.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="flex h-full min-h-[380px] flex-col justify-between border border-forest-950/12 bg-cream-50/60 p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <Eyebrow>Our mission</Eyebrow>
                  <span className="font-serif text-sm italic text-forest-500">02</span>
                </div>
                <p className="mt-16 max-w-lg text-[clamp(1.25rem,2vw,1.7rem)] leading-[1.4] tracking-[-0.02em] text-forest-950">
                  To deliver practical, high-quality services in technology,
                  education, people development, recruitment, AI, marketing and
                  customer experience that create lasting value for individuals,
                  businesses and communities.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-cream-100">
        <div className="page-shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Reveal>
                <Eyebrow>02 / What we stand for</Eyebrow>
                <h2 className="mt-6 max-w-[12ch] text-[clamp(2.5rem,4.4vw,4.2rem)] font-medium leading-[1] tracking-[-0.04em]">
                  The principles behind the work.
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-forest-950/15">
                {values.map((value, index) => (
                  <Reveal key={value.title} delay={index * 0.04}>
                    <div className="group grid gap-3 border-b border-forest-950/12 py-6 transition-colors duration-500 hover:bg-forest-900/[0.025] sm:grid-cols-[5rem_1fr_1.4fr] sm:items-baseline sm:gap-6 sm:py-7">
                      <span className="font-serif text-base italic text-forest-600">
                        0{index + 1}
                      </span>
                      <h3 className="text-xl font-medium tracking-[-0.02em] sm:text-2xl">
                        {value.title}
                      </h3>
                      <p className="text-sm leading-[1.75] text-ink-soft">
                        {value.copy}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-forest-950/10 bg-cream-100">
        <div className="page-shell py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <Reveal>
              <Eyebrow>03 / What we do</Eyebrow>
              <h2 className="mt-5 max-w-[18ch] text-[clamp(2.2rem,4vw,3.7rem)] font-medium leading-[1.02] tracking-[-0.04em]">
                Eight services, connected by one standard.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                href="/services"
                className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-800"
              >
                Explore all services
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-950/20 transition-all duration-500 group-hover:bg-forest-950 group-hover:text-cream-50">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid border-t border-forest-950/12 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex items-center justify-between gap-4 border-b border-forest-950/12 py-4 pr-4 text-[13px] text-ink-soft transition-colors hover:text-forest-900 sm:odd:border-r sm:odd:pr-6 lg:[&:not(:nth-child(4n))]:border-r"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-serif text-[11px] italic text-forest-500">
                    {service.number}
                  </span>
                  {service.shortTitle}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 opacity-40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  strokeWidth={1.5}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand eyebrow="04 / Start a conversation" />
    </>
  );
}
