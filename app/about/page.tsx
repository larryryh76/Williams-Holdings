import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";
import { sitePhotos } from "@/lib/photography";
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
        <div className="world-map-light pointer-events-none absolute bottom-0 right-0 h-full w-[75%] opacity-[0.045]" aria-hidden="true" />

        <div className="page-shell relative z-[2] pb-14 pt-[104px] sm:pb-16 lg:pb-20 lg:pt-[132px]">
          <Breadcrumbs
            items={[{ label: "About Us" }]}
            tone="light"
            className="mb-10 lg:mb-14"
          />

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <Eyebrow tone="light">About Williams Holdings</Eyebrow>
              <h1 className="mt-6 max-w-[11ch] text-[clamp(3rem,6.2vw,5.9rem)] font-medium leading-[0.94] tracking-[-0.05em]">
                Built around{" "}
                <span className="serif-accent text-sage-300">real needs.</span>
              </h1>
              <p className="mt-7 max-w-xl text-[15px] leading-[1.8] text-sage-200/75 sm:text-base">
                A multi-sector business group focused on solving real human and
                organisational problems.
              </p>
              <a
                href="#who-we-are"
                className="group mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream-100/75 transition-colors hover:text-cream-50"
              >
                Get to know the group
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream-100/25 transition-all duration-500 group-hover:border-cream-100/60 group-hover:bg-cream-100/10">
                  <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </a>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <Reveal delay={0.1}>
                <figure className="relative">
                  <div className="relative aspect-[4/5] overflow-hidden border border-cream-100/15">
                    <Image
                      src={sitePhotos.aboutHero.src}
                      alt={sitePhotos.aboutHero.alt}
                      fill
                      loading="eager"
                      fetchPriority="high"
                      sizes="(max-width: 1023px) 100vw, 42vw"
                      className="object-cover"
                      style={{ objectPosition: sitePhotos.aboutHero.position }}
                    />
                    <div
                      className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,18,12,0.7)_0%,rgba(7,18,12,0.02)_42%,transparent_68%)]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="absolute bottom-4 left-4 flex items-center gap-3 border border-cream-100/20 bg-forest-950/70 p-3 pr-5 backdrop-blur-md sm:bottom-5 sm:left-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-cream-100 p-1.5">
                      <Image
                        src="/brand/williams-holdings-emblem.png"
                        alt="Williams Holdings emblem"
                        width={534}
                        height={672}
                        sizes="48px"
                        className="h-full w-auto object-contain"
                      />
                    </span>
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-cream-50">
                        Multi-sector group
                      </p>
                      <p className="mt-1 text-[10px] text-sage-300/65">
                        Eight integrated disciplines
                      </p>
                    </div>
                  </div>
                </figure>
              </Reveal>
            </div>
          </div>

          <div className="mt-14 grid gap-4 border-t border-cream-100/15 pt-5 text-[9px] uppercase tracking-[0.18em] text-sage-300/55 sm:grid-cols-3 sm:gap-6">
            <span>Global outlook</span>
            <span className="sm:text-center">Built for people &amp; organisations</span>
            <span className="sm:text-right">Eight integrated disciplines</span>
          </div>
        </div>
      </section>

      <section id="who-we-are" className="relative scroll-mt-28 overflow-hidden bg-cream-100">
        <div className="page-shell py-20 sm:py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Reveal>
                <figure className="relative overflow-hidden bg-forest-900">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={sitePhotos.aboutTeam.src}
                      alt={sitePhotos.aboutTeam.alt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 42vw"
                      quality={82}
                      className="object-cover"
                      style={{ objectPosition: sitePhotos.aboutTeam.position }}
                    />
                    <div
                      className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,18,12,0.72)_0%,transparent_55%)]"
                      aria-hidden="true"
                    />
                    <figcaption className="absolute bottom-0 left-0 right-0 flex items-center gap-3 p-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-cream-100 sm:p-6">
                      <span className="h-px w-7 bg-sage-300/60" aria-hidden="true" />
                      Built around real needs
                    </figcaption>
                  </div>
                </figure>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-6 grid grid-cols-2 gap-px border border-forest-950/12 bg-forest-950/12 sm:grid-cols-5">
                  {words.map((word, index) => (
                    <div key={word} className="bg-cream-100 px-3 py-3.5">
                      <span className="font-serif text-[10px] italic text-forest-500">
                        0{index + 1}
                      </span>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-forest-900">
                        {word}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal>
                <Eyebrow>01 / Who we are</Eyebrow>
                <p className="mt-6 font-serif text-2xl italic leading-tight text-forest-700">
                  The best businesses are built around real needs.
                </p>
                <p className="mt-6 max-w-[21ch] text-[clamp(2rem,3.8vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.04em] text-ink">
                  Williams Holdings is a multi-sector business group focused on
                  solving real human and organisational problems.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mt-8 max-w-xl border-t border-forest-950/12 pt-7 text-[15px] leading-[1.8] text-ink-soft">
                  We believe the best businesses are built around real needs. So
                  we build solutions that help people learn, earn, hire, grow and
                  work better.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/services"
                    className="group inline-flex items-center gap-3 rounded-full border border-forest-900 bg-forest-800 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-cream-50 transition-colors duration-500 hover:bg-forest-950"
                  >
                    Explore our services
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.6}
                    />
                  </Link>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 px-2 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-800"
                  >
                    Start a conversation
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.6}
                    />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#e9ecdf]">
        <div className="page-shell py-20 sm:py-24 lg:py-28">
          <div className="flex flex-col justify-between gap-8 border-b border-forest-950/15 pb-8 md:flex-row md:items-end">
            <Reveal>
              <Eyebrow>02 / Vision &amp; mission</Eyebrow>
              <h2 className="mt-5 max-w-[15ch] text-[clamp(2.4rem,4.2vw,3.9rem)] font-medium leading-[1.02] tracking-[-0.045em]">
                What we are building, and{" "}
                <span className="serif-accent text-forest-700">why.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="max-w-sm text-[15px] leading-[1.8] text-ink-soft">
                A clear purpose, expressed in the way we work and the services we
                deliver.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <article className="forest-panel relative flex h-full min-h-[470px] flex-col justify-between overflow-hidden p-7 text-cream-100 sm:p-9">
                <Image
                  src={sitePhotos.aboutVision.src}
                  alt={sitePhotos.aboutVision.alt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  quality={80}
                  className="object-cover opacity-30"
                  style={{ objectPosition: sitePhotos.aboutVision.position }}
                />
                <div
                  className="absolute inset-0 bg-[linear-gradient(110deg,rgba(10,24,16,0.92)_0%,rgba(10,24,16,0.7)_55%,rgba(10,24,16,0.35)_100%)]"
                  aria-hidden="true"
                />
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

            <Reveal delay={0.08} className="lg:col-span-5">
              <article className="flex h-full flex-col overflow-hidden border border-forest-950/12 bg-cream-50/70">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={sitePhotos.aboutMission.src}
                    alt={sitePhotos.aboutMission.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    quality={80}
                    className="object-cover"
                    style={{ objectPosition: sitePhotos.aboutMission.position }}
                  />
                  <div
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,18,12,0.45)_0%,transparent_55%)]"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                  <div className="flex items-center justify-between">
                    <Eyebrow>Our mission</Eyebrow>
                    <span className="font-serif text-sm italic text-forest-500">02</span>
                  </div>
                  <p className="mt-7 max-w-lg text-[clamp(1.2rem,1.8vw,1.55rem)] leading-[1.45] tracking-[-0.02em] text-forest-950">
                    To deliver practical, high-quality services across all eight
                    disciplines — Technology; Training & Education; Mentorship &
                    Coaching; Recruitment & Staffing; AI Solutions; Social Media
                    Management; Business Consultancy; and Customer Service
                    Solutions — creating lasting value for individuals, businesses
                    and communities.
                  </p>
                </div>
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
                <Eyebrow>03 / What we stand for</Eyebrow>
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
              <Eyebrow>04 / What we do</Eyebrow>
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

      <CtaBand eyebrow="05 / Start a conversation" />
    </>
  );
}
