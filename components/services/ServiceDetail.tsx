import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Service } from "@/lib/services";
import { getRelatedServices } from "@/lib/services";
import { getServicePhotography } from "@/lib/photography";
import { ServiceHero } from "./ServiceHero";
import { ServiceIcon } from "./ServiceIcon";
import { ServiceMotif } from "./ServiceMotif";
import { ServiceCard } from "./ServiceCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

type ServiceDetailProps = {
  service: Service;
};

export function ServiceDetail({ service }: ServiceDetailProps) {
  const contactLink = `/contact?service=${service.slug}&intent=${service.intent}`;
  const related = getRelatedServices(service.slug, 3);
  const photography = getServicePhotography(service.slug);
  const imageFirst = Number(service.number) % 2 === 0;

  return (
    <>
      <ServiceHero service={service} />

      <section
        id="what-it-is"
        className="relative scroll-mt-28 overflow-hidden bg-cream-100"
      >
        <div className="page-shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div
              className={`lg:col-span-7 ${
                imageFirst ? "lg:col-start-6" : "lg:col-start-1"
              }`}
            >
              <Reveal>
                <Eyebrow>01 / What it is</Eyebrow>
                <h2 className="mt-6 max-w-[12ch] text-[clamp(2.2rem,3.7vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.04em]">
                  A practical answer to a real need.
                </h2>
              </Reveal>

              <div className="mt-8">
                {service.whatItIs.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={index * 0.06}>
                    <p
                      className={
                        index === 0
                          ? "text-[clamp(1.3rem,2.2vw,1.8rem)] leading-[1.45] tracking-[-0.02em] text-ink"
                          : "mt-6 text-[15px] leading-[1.8] text-ink-soft sm:text-base"
                      }
                    >
                      {paragraph}
                    </p>
                  </Reveal>
                ))}

                {service.example ? (
                  <Reveal delay={0.12}>
                    <div className="relative mt-10 border border-forest-950/12 bg-[#eceee2] p-6 sm:p-8">
                      <span
                        className="pointer-events-none absolute right-5 top-2 font-serif text-[6rem] italic leading-none text-forest-800/10"
                        aria-hidden="true"
                      >
                        &ldquo;
                      </span>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-forest-700">
                        Example
                      </p>
                      <p className="mt-3 max-w-2xl font-serif text-[1.35rem] italic leading-[1.4] text-forest-950 sm:text-[1.55rem]">
                        {service.example}
                      </p>
                    </div>
                  </Reveal>
                ) : null}
              </div>
            </div>

            <div
              className={`lg:col-span-4 ${
                imageFirst ? "lg:col-start-1" : "lg:col-start-9"
              }`}
            >
              <Reveal delay={0.1} className="lg:sticky lg:top-28">
                <figure className="relative overflow-hidden bg-forest-900 shadow-soft">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={photography.detail.src}
                      alt={photography.detail.alt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 34vw"
                      quality={82}
                      className="object-cover"
                      style={{
                        objectPosition:
                          photography.detailPosition ??
                          photography.detail.position,
                      }}
                    />
                    <div
                      className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,18,12,0.82)_0%,rgba(7,18,12,0.04)_44%,transparent_72%)]"
                      aria-hidden="true"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 text-cream-100">
                      <span className="flex items-center gap-3 text-[8px] font-semibold uppercase tracking-[0.2em] text-sage-200/80">
                        <span className="h-px w-6 bg-sage-300/60" aria-hidden="true" />
                        In practice
                      </span>
                      <p className="mt-2 font-serif text-[1.35rem] italic leading-tight text-cream-50">
                        {service.discipline}
                      </p>
                    </figcaption>
                  </div>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {service.steps ? (
        <section className="relative overflow-hidden bg-[#e9ecdf]">
          <div className="page-shell py-20 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Reveal>
                  <Eyebrow>02 / How it works</Eyebrow>
                  <h2 className="mt-6 max-w-[11ch] text-[clamp(2.2rem,3.8vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.04em]">
                    A clear path from brief to connection.
                  </h2>
                </Reveal>
              </div>

              <div className="lg:col-span-8">
                <div className="grid gap-px border border-forest-950/12 bg-forest-950/12 sm:grid-cols-2">
                  {service.steps.map((step, index) => (
                    <Reveal key={step.title} delay={index * 0.055} className="h-full">
                      <div className="flex h-full flex-col justify-between bg-[#f0f1e6] p-6 sm:p-7">
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-sm italic text-forest-600">
                            0{index + 1}
                          </span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-forest-950/15 text-forest-700">
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} />
                          </span>
                        </div>
                        <div className="mt-10">
                          <h3 className="text-xl font-medium tracking-[-0.02em]">
                            {step.title}
                          </h3>
                          <p className="mt-2 text-sm leading-[1.7] text-ink-soft">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section id="what-we-offer" className="relative overflow-hidden bg-cream-100">
        <div className="page-shell py-20 sm:py-24 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>{service.steps ? "03" : "02"} / What we offer</Eyebrow>
                <h2 className="mt-6 max-w-[14ch] text-[clamp(2.5rem,4.4vw,4.2rem)] font-medium leading-[1] tracking-[-0.04em]">
                  What we can put to work for you.
                </h2>
              </Reveal>

              <div className="mt-10 border-t border-forest-950/15">
                {service.offers.map((offer, index) => (
                  <Reveal key={offer} delay={index * 0.035}>
                    <div className="group flex items-center gap-5 border-b border-forest-950/12 py-5 transition-colors duration-500 hover:bg-forest-900/[0.025] sm:py-6">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest-950/15 text-forest-700 transition-colors duration-500 group-hover:border-forest-700 group-hover:bg-forest-800 group-hover:text-cream-50">
                        <Check className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </span>
                      <p className="text-[15px] leading-[1.6] text-ink-soft sm:text-[17px]">
                        {offer}
                      </p>
                      <span className="ml-auto font-serif text-xs italic text-forest-500/60">
                        0{index + 1}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={0.1} className="lg:sticky lg:top-28">
                <div className="forest-panel relative overflow-hidden p-7 text-cream-100 sm:p-8">
                  <div className="grain-overlay-dark" aria-hidden="true" />
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-cream-100/10"
                    aria-hidden="true"
                  />
                  <div className="relative z-[1]">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/15"
                      style={{ color: service.accent }}
                    >
                      <ServiceIcon motif={service.motif} className="h-5 w-5" />
                    </div>
                    <p className="mt-7 text-[9px] font-semibold uppercase tracking-[0.2em] text-sage-400">
                      Who it is for
                    </p>
                    <p className="mt-3 text-[17px] leading-[1.6] text-cream-100/90">
                      {service.whoItIsFor}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {service.employer && service.jobSeeker ? (
        <section className="relative overflow-hidden bg-[#e9ecdf]">
          <div className="page-shell py-20 sm:py-24">
            <div className="grid gap-4 md:grid-cols-2">
              <Reveal>
                <div className="flex h-full flex-col justify-between border border-forest-950/12 bg-cream-50/70 p-7 sm:p-9">
                  <div>
                    <Eyebrow>For employers</Eyebrow>
                    <p className="mt-5 max-w-md text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.3] tracking-[-0.02em]">
                      {service.employer.copy}
                    </p>
                  </div>
                  <div className="mt-10">
                    <Link
                      href={`/contact?service=${service.slug}&intent=hire`}
                      className="group inline-flex items-center gap-3 rounded-full border border-forest-900 bg-forest-800 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-cream-50 transition-colors duration-500 hover:bg-forest-950"
                    >
                      {service.employer.ctaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} />
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="forest-panel relative flex h-full flex-col justify-between overflow-hidden p-7 text-cream-100 sm:p-9">
                  <div className="grain-overlay-dark" aria-hidden="true" />
                  <div className="relative z-[1]">
                    <Eyebrow tone="light">For job seekers</Eyebrow>
                    <p className="mt-5 max-w-md text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.3] tracking-[-0.02em]">
                      {service.jobSeeker.copy}
                    </p>
                  </div>
                  <div className="relative z-[1] mt-10">
                    <Link
                      href={`/contact?service=${service.slug}&intent=cv`}
                      className="group inline-flex items-center gap-3 rounded-full bg-cream-100 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-forest-950 transition-colors duration-500 hover:bg-white"
                    >
                      {service.jobSeeker.ctaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} />
                    </Link>
                    <p className="mt-4 max-w-sm text-[11px] leading-relaxed text-sage-300/60">
                      Use the enquiry form to tell us about yourself and include a
                      link to your CV or professional profile.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      <section className="relative overflow-hidden bg-forest-950 text-cream-100">
        <div className="grain-overlay-dark" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(48% 80% at 84% 18%, ${service.accent}1f 0%, transparent 68%)`,
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -bottom-36 -left-20 h-80 w-80 rounded-full border border-cream-100/[0.07]" aria-hidden="true" />

        <div className="page-shell relative z-[2] py-20 sm:py-24 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <Eyebrow tone="light">
                  {service.steps ? "04" : "03"} / Why it matters
                </Eyebrow>
                <p className="mt-6 max-w-[18ch] font-serif text-[clamp(2.3rem,4.8vw,4.6rem)] italic leading-[1.06] tracking-[-0.025em]">
                  {service.whyItMatters}
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-3 lg:col-start-10">
              <Reveal delay={0.1}>
                <div
                  className="flex h-24 w-24 items-center justify-center rounded-full border border-cream-100/15"
                  style={{ color: service.accent }}
                  aria-hidden="true"
                >
                  <ServiceMotif motif={service.motif} className="h-14 w-14" />
                </div>
                <p className="mt-5 text-[10px] uppercase leading-[1.7] tracking-[0.16em] text-sage-300/55">
                  Williams Holdings
                  <br />
                  {service.discipline}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-cream-100">
        <div className="page-shell py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-6 border-b border-forest-950/12 pb-8 sm:flex-row sm:items-end">
            <Reveal>
              <Eyebrow>More from the group</Eyebrow>
              <h2 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-medium leading-[1] tracking-[-0.04em]">
                Keep exploring.
              </h2>
            </Reveal>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-forest-800"
            >
              All services
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} />
            </Link>
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.05} className="h-full">
                <ServiceCard service={item} variant="light" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={`${service.steps ? "05" : "04"} / Next step`}
        title={service.ctaHeading}
        description="Tell us what you need and we'll take it from there."
        buttonLabel="Talk to Us"
        href={contactLink}
        secondaryHref="/services"
        secondaryLabel="Back to all services"
      />
    </>
  );
}
