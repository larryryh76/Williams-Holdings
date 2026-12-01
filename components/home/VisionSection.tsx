import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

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

export function VisionSection() {
  return (
    <section className="relative overflow-hidden bg-[#e9ecdf]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-forest-950/10"
        aria-hidden="true"
      />
      <div className="page-shell relative z-[2] py-20 sm:py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>03 / Our vision</Eyebrow>
              <h2 className="mt-6 max-w-[12ch] text-[clamp(2.8rem,5vw,4.9rem)] font-medium leading-[0.98] tracking-[-0.045em] text-forest-950">
                An empire of businesses, built around{" "}
                <span className="serif-accent text-forest-700">real needs.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <blockquote className="mt-8 border-l border-forest-950/20 pl-5 text-[15px] leading-[1.8] text-ink-soft sm:text-base">
                To build an empire of businesses that solve real human problems,
                create opportunities and make life and work easier for people and
                organisations.
              </blockquote>
            </Reveal>

            <Reveal delay={0.16}>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.19em] text-forest-800"
              >
                Our vision and values
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-forest-950/20 transition-all duration-500 group-hover:bg-forest-950 group-hover:text-cream-50">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </span>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1} className="h-full">
              <div className="forest-panel relative flex min-h-[460px] flex-col justify-between overflow-hidden p-7 text-cream-100 shadow-soft sm:p-9 lg:min-h-[500px]">
                <div className="world-map-light pointer-events-none absolute inset-0 opacity-[0.11]" aria-hidden="true" />
                <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-cream-100/10" aria-hidden="true" />
                <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-cream-100/[0.07]" aria-hidden="true" />
                <div className="grain-overlay-dark" aria-hidden="true" />

                <div className="relative z-[1] flex items-center justify-between gap-4">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-sage-300/75">
                    Global outlook
                  </span>
                  <span className="font-serif text-sm italic text-sage-300/60">
                    08 disciplines
                  </span>
                </div>

                <div className="relative z-[1] my-12 grid gap-7 sm:grid-cols-2">
                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.02em]">
                      For individuals
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.75] text-sage-200/75">
                      Learn, earn, grow and work better with services built around
                      your next step.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.02em]">
                      For organisations
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.75] text-sage-200/75">
                      Hire, perform and serve customers better with practical
                      support across technology, people and growth.
                    </p>
                  </div>
                </div>

                <div className="relative z-[1] border-t border-cream-100/15 pt-6">
                  <p className="max-w-md font-serif text-[1.45rem] italic leading-[1.25] text-cream-100/90 sm:text-[1.6rem]">
                    A global outlook, with particular attention to the African
                    market.
                  </p>
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-sage-400">
                    Williams Holdings
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid border-t border-forest-950/15 sm:mt-20 md:grid-cols-5">
          {values.map((value, index) => (
            <Reveal
              key={value.title}
              delay={index * 0.045}
              className="border-b border-forest-950/12 py-6 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <p className="font-serif text-sm italic text-forest-700">
                0{index + 1}
              </p>
              <h3 className="mt-2 text-[13px] font-semibold uppercase tracking-[0.12em]">
                {value.title}
              </h3>
              <p className="mt-2 text-[12.5px] leading-[1.65] text-ink-soft/80">
                {value.copy}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
