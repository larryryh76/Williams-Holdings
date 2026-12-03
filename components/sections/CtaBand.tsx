import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type CtaBandProps = {
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  buttonLabel?: string;
  href?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function CtaBand({
  eyebrow = "Start a conversation",
  title = (
    <>
      Ready to grow, hire, learn or{" "}
      <span className="serif-accent text-sage-300">build?</span>
    </>
  ),
  description = "Let's talk about how Williams Holdings can help.",
  buttonLabel = "Contact Us",
  href = "/contact",
  secondaryHref = "/services",
  secondaryLabel = "Explore our services",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-forest-950 text-cream-100">
      <div className="grain-overlay-dark" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_78%_18%,rgba(92,137,96,0.32),transparent_70%),radial-gradient(45%_55%_at_8%_100%,rgba(43,79,49,0.42),transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 top-1/2 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full border border-cream-100/[0.07]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full border border-cream-100/[0.05]"
        aria-hidden="true"
      />

      <div className="page-shell relative z-[2] py-20 sm:py-24 lg:py-28">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <span className="eyebrow text-sage-300">
                <span className="eyebrow-line" aria-hidden="true" />
                {eyebrow}
              </span>
              <h2 className="mt-6 max-w-[18ch] text-[clamp(2.7rem,5.6vw,5.8rem)] font-medium leading-[0.98] tracking-[-0.045em]">
                {title}
              </h2>
              <p className="mt-6 max-w-xl text-[15px] leading-[1.8] text-sage-200/75 sm:text-base">
                {description}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Reveal delay={0.12}>
              <div className="flex flex-col items-start gap-6">
                <Button href={href} variant="light" size="lg">
                  {buttonLabel}
                </Button>
                <a
                  href={secondaryHref}
                  className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-sage-300 transition-colors hover:text-cream-50"
                >
                  {secondaryLabel}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.6}
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between gap-6 border-t border-cream-100/10 pt-6 sm:mt-20">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-cream-100 p-1.5">
              <Image
                src="/brand/williams-holdings-emblem.png"
                alt=""
                width={534}
                height={672}
                sizes="48px"
                className="h-full w-auto object-contain"
              />
            </span>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-sage-300/70">
              One group · Many ways forward
            </p>
          </div>
          <p className="hidden text-[9px] uppercase tracking-[0.18em] text-sage-300/50 sm:block">
            Technology · Education · People · AI · Growth
          </p>
        </div>
      </div>
    </section>
  );
}
