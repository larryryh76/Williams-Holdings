import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { sitePhotos } from "@/lib/photography";

export function Intro() {
  return (
    <section id="introduction" className="relative overflow-hidden bg-cream-100">
      <div
        className="pointer-events-none absolute right-0 top-0 h-[30rem] w-[30rem] translate-x-1/3 -translate-y-1/3 rounded-full border border-forest-950/[0.06]"
        aria-hidden="true"
      />
      <div className="page-shell relative z-[2] py-20 sm:py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <Eyebrow>01 / The group</Eyebrow>
                <h2 className="mt-6 max-w-[14ch] text-[clamp(2.4rem,4.2vw,4rem)] font-medium leading-[1.01] tracking-[-0.04em] text-ink">
                  A group built around{" "}
                  <span className="serif-accent text-forest-700">real needs.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-8 max-w-[27ch] font-serif text-[clamp(1.65rem,2.7vw,2.45rem)] italic leading-[1.18] tracking-[-0.02em] text-forest-900">
                  Williams Holdings was founded with one clear purpose: to build
                  an empire of businesses that solve real problems, create
                  opportunities and make life and work easier.
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="mt-7 max-w-md text-[15px] leading-[1.8] text-ink-soft">
                  Whether you are an individual looking to grow, or an
                  organisation looking to perform better, we have a solution for
                  you.
                </p>
              </Reveal>

              <Reveal delay={0.22}>
                <Link
                  href="/about"
                  className="group mt-9 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.19em] text-forest-800"
                >
                  More about us
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-forest-950/20 transition-all duration-500 group-hover:bg-forest-950 group-hover:text-cream-50">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <figure className="relative overflow-hidden bg-forest-900">
                <div className="relative aspect-[5/4] overflow-hidden">
                  <Image
                    src={sitePhotos.homeIntro.src}
                    alt={sitePhotos.homeIntro.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    quality={82}
                    className="object-cover"
                    style={{ objectPosition: sitePhotos.homeIntro.position }}
                  />
                  <div
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,20,13,0.88)_0%,rgba(8,20,13,0.18)_46%,transparent_72%)]"
                    aria-hidden="true"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 text-cream-100 sm:flex-row sm:items-end sm:justify-between sm:p-7">
                    <span className="flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-sage-200">
                      <span className="h-px w-7 bg-sage-300/60" aria-hidden="true" />
                      Built around real needs
                    </span>
                    <span className="max-w-[15rem] text-[11px] leading-relaxed text-cream-100/70">
                      Eight disciplines, connected by one standard.
                    </span>
                  </figcaption>
                </div>
              </figure>
            </Reveal>

            <div className="mt-8 grid grid-cols-2 border-t border-forest-950/12 pt-7">
              <Reveal>
                <p className="font-serif text-[2.6rem] italic leading-none text-forest-700">
                  08
                </p>
                <p className="mt-2 text-[9px] font-semibold uppercase leading-[1.6] tracking-[0.18em] text-forest-800/60">
                  Service areas
                  <br />
                  across the group
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="font-serif text-[2.6rem] italic leading-none text-forest-700">
                  One
                </p>
                <p className="mt-2 text-[9px] font-semibold uppercase leading-[1.6] tracking-[0.18em] text-forest-800/60">
                  Shared standard
                  <br />
                  of delivery
                </p>
              </Reveal>
            </div>

            <div className="mt-8 grid gap-8 border-t border-forest-950/12 pt-8 sm:grid-cols-2">
              <Reveal delay={0.08}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-700">
                  Where we focus
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-x-5 gap-y-2.5 sm:grid-cols-1">
                  {[
                    "Technology",
                    "Education",
                    "People development",
                    "Recruitment",
                    "Artificial intelligence",
                    "Marketing",
                    "Customer experience",
                  ].map((item, index) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 text-[13px] text-ink-soft"
                    >
                      <span className="font-serif text-[11px] italic text-forest-600">
                        0{index + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="text-[15px] leading-[1.8] text-ink-soft">
                  We work across technology, education, people development,
                  recruitment, artificial intelligence, marketing and customer
                  experience.
                </p>
                <p className="mt-5 border-l border-forest-950/15 pl-5 text-[13px] leading-[1.75] text-ink-soft/80">
                  One group, built so that each service can stand alone — and
                  work even better together.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
