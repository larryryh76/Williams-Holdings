import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function Intro() {
  return (
    <section id="introduction" className="relative overflow-hidden bg-cream-100">
      <div
        className="pointer-events-none absolute right-0 top-0 h-[30rem] w-[30rem] translate-x-1/3 -translate-y-1/3 rounded-full border border-forest-950/[0.06]"
        aria-hidden="true"
      />
      <div className="page-shell relative z-[2] py-20 sm:py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <Eyebrow>01 / The group</Eyebrow>
                <h2 className="mt-6 max-w-[16ch] text-[clamp(2.4rem,4.2vw,4rem)] font-medium leading-[1.01] tracking-[-0.04em] text-ink">
                  A group built
                  <br />
                  around <span className="serif-accent text-forest-700">real needs.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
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

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="max-w-[26ch] font-serif text-[clamp(1.85rem,3.2vw,3rem)] italic leading-[1.15] tracking-[-0.02em] text-forest-900">
                Williams Holdings was founded with one clear purpose: to build an
                empire of businesses that solve real problems, create opportunities
                and make life and work easier.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-8 border-t border-forest-950/12 pt-8 sm:grid-cols-2 sm:gap-10">
              <Reveal delay={0.08}>
                <div className="space-y-5">
                  <p className="text-[15px] leading-[1.8] text-ink-soft">
                    We work across technology, education, people development,
                    recruitment, artificial intelligence, marketing and customer
                    experience.
                  </p>
                  <p className="text-[15px] leading-[1.8] text-ink-soft">
                    Whether you are an individual looking to grow, or an
                    organisation looking to perform better, we have a solution
                    for you.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="border-l border-forest-950/12 pl-6 sm:pl-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-700">
                    Where we focus
                  </p>
                  <ul className="mt-4 space-y-2.5">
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
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
