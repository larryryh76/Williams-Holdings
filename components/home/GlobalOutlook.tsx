import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe2 } from "lucide-react";
import { Globe } from "@/components/globe/Globe";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { sitePhotos } from "@/lib/photography";

export function GlobalOutlook() {
  return (
    <section className="dark-atmosphere relative overflow-hidden text-cream-100">
      <div className="grain-overlay-dark" aria-hidden="true" />
      <div
        className="world-map-light pointer-events-none absolute inset-0 opacity-[0.045]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cream-100/15 to-transparent"
        aria-hidden="true"
      />

      <div className="page-shell relative z-[2] py-20 sm:py-24 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow tone="light">05 / Global outlook</Eyebrow>
              <h2 className="mt-6 max-w-[12ch] text-[clamp(2.6rem,4.6vw,4.4rem)] font-medium leading-[1] tracking-[-0.045em]">
                A wider horizon.
                <br />
                <span className="serif-accent text-sage-300">A closer focus.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 max-w-md text-[15px] leading-[1.8] text-sage-200/75">
                The problems we solve are human, but the perspective we bring is
                global. We combine an international outlook with a close
                understanding of the markets where our clients live and work.
              </p>
              <blockquote className="mt-7 border-l border-sage-300/35 pl-5 font-serif text-[clamp(1.4rem,2.2vw,1.9rem)] italic leading-[1.3] text-cream-50">
                A global outlook, with particular attention to the African
                market.
              </blockquote>
            </Reveal>

            <div className="mt-9 grid gap-7 border-t border-cream-100/15 pt-7 sm:grid-cols-2">
              <Reveal delay={0.12}>
                <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-sage-300/75">
                  <Globe2 className="h-3 w-3" strokeWidth={1.5} />
                  For individuals
                </p>
                <p className="mt-3 text-[13px] leading-[1.75] text-sage-200/65">
                  Learn, earn, grow and work better with services built around
                  your next step.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-sage-300/75">
                  <Globe2 className="h-3 w-3" strokeWidth={1.5} />
                  For organisations
                </p>
                <p className="mt-3 text-[13px] leading-[1.75] text-sage-200/65">
                  Hire, perform and serve customers better with practical support
                  across technology, people and growth.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.24}>
              <Link
                href="/services"
                className="group mt-9 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream-100/75 transition-colors hover:text-cream-50"
              >
                Explore the group
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream-100/25 transition-all duration-500 group-hover:border-cream-100/60 group-hover:bg-cream-100/10">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.12}>
              <div className="relative mx-auto aspect-square w-full max-w-[600px]">
                <div
                  className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(146,178,136,0.2)_0%,rgba(146,178,136,0.05)_45%,transparent_68%)] blur-2xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-[2%] rounded-full border border-cream-100/[0.08]"
                  aria-hidden="true"
                />
                <div
                  className="rotating-orbit pointer-events-none absolute inset-[10%] rounded-full border border-dashed border-cream-100/[0.12]"
                  aria-hidden="true"
                />
                <div
                  className="rotating-orbit-reverse pointer-events-none absolute inset-[17%] rounded-full border border-cream-100/[0.07]"
                  aria-hidden="true"
                />

                <Globe className="relative z-[2]" />

                <figure className="absolute -bottom-3 left-0 z-[3] w-[46%] max-w-[225px] overflow-hidden border border-cream-100/25 bg-forest-950/40 p-1.5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:-left-3 sm:max-w-[260px]">
                  <div className="relative aspect-[5/4] overflow-hidden">
                    <Image
                      src={sitePhotos.homeGlobalTeam.src}
                      alt={sitePhotos.homeGlobalTeam.alt}
                      fill
                      sizes="(max-width: 639px) 46vw, 260px"
                      quality={80}
                      className="object-cover"
                      style={{ objectPosition: sitePhotos.homeGlobalTeam.position }}
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-2 px-2 pb-0.5 pt-2">
                    <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-sage-200/80">
                      A connected outlook
                    </span>
                    <span className="font-serif text-[11px] italic text-sage-300/60">
                      08
                    </span>
                  </figcaption>
                </figure>

                <span className="absolute right-1 top-6 hidden text-[8px] font-semibold uppercase leading-[1.8] tracking-[0.22em] text-sage-300/40 sm:block">
                  Africa
                  <br />
                  Europe
                  <br />
                  Americas
                  <br />
                  Middle East
                  <br />
                  Asia
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
