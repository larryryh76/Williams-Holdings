import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { sitePhotos } from "@/lib/photography";

const reasons = [
  {
    title: "Real needs come first",
    copy: "Every engagement starts with the problem you actually need to solve — not a product we want to sell.",
  },
  {
    title: "One group, many capabilities",
    copy: "Technology, education, people and growth sit together, so the answer can be joined up.",
  },
  {
    title: "Practical by design",
    copy: "Our solutions are clear, useful and easy to apply in the real world of work.",
  },
  {
    title: "A global outlook",
    copy: "We bring a global outlook, with particular attention to the African market.",
  },
];

export function WhyWilliams() {
  return (
    <section className="relative overflow-hidden bg-[#e9ecdf]">
      <div
        className="pointer-events-none absolute -right-40 top-16 h-[34rem] w-[34rem] rounded-full border border-forest-950/[0.07]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-32 h-[25rem] w-[25rem] rounded-full border border-forest-950/[0.05]"
        aria-hidden="true"
      />

      <div className="page-shell relative z-[2] py-20 sm:py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <figure className="relative overflow-hidden bg-forest-900">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={sitePhotos.homeWhy.src}
                    alt={sitePhotos.homeWhy.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 48vw"
                    quality={82}
                    className="object-cover"
                    style={{ objectPosition: sitePhotos.homeWhy.position }}
                  />
                  <div
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,20,13,0.82)_0%,rgba(8,20,13,0.08)_44%,transparent_70%)]"
                    aria-hidden="true"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-cream-100 sm:p-8">
                    <span className="flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-sage-200">
                      <span className="h-px w-7 bg-sage-300/60" aria-hidden="true" />
                      Our approach
                    </span>
                    <p className="mt-3 max-w-[19rem] font-serif text-[1.55rem] italic leading-[1.22] text-cream-50 sm:text-[1.8rem]">
                      The right guidance can shorten the journey.
                    </p>
                  </figcaption>
                </div>
              </figure>
            </Reveal>

            <div className="mt-5 flex items-center justify-between border-t border-forest-950/15 pt-4 text-[9px] uppercase tracking-[0.18em] text-forest-800/55">
              <span>Guidance, shared</span>
              <span className="font-serif text-sm italic normal-case tracking-normal text-forest-700/70">
                Williams Holdings
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <Eyebrow>03 / Why Williams Holdings</Eyebrow>
              <h2 className="mt-6 max-w-[13ch] text-[clamp(2.5rem,4.4vw,4.2rem)] font-medium leading-[1] tracking-[-0.045em] text-forest-950">
                Built to make a{" "}
                <span className="serif-accent text-forest-700">
                  practical difference.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-ink-soft">
                We are not here to add more noise. We are here to understand the
                problem, bring the right capability and leave people and
                organisations better able to move forward.
              </p>
            </Reveal>

            <div className="mt-9 border-t border-forest-950/15">
              {reasons.map((reason, index) => (
                <Reveal key={reason.title} delay={index * 0.045}>
                  <div className="group grid gap-3 border-b border-forest-950/12 py-5 transition-colors duration-500 hover:bg-forest-900/[0.025] sm:grid-cols-[2.5rem_1fr] sm:gap-5">
                    <span className="font-serif text-sm italic text-forest-600">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-forest-950">
                        {reason.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-[13.5px] leading-[1.7] text-ink-soft/85">
                        {reason.copy}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18}>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.19em] text-forest-800"
              >
                The group behind the work
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-forest-950/20 transition-all duration-500 group-hover:bg-forest-950 group-hover:text-cream-50">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
