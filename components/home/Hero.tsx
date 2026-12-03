"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown, Globe2, MoveDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { sitePhotos } from "@/lib/photography";

const headlineLines = [
  { text: "Building", serif: false },
  { text: "businesses", serif: false },
  { text: "that solve", serif: false },
  { text: "real human", serif: true },
  { text: "problems.", serif: true },
];

const sectorItems = [
  "Technology",
  "Education",
  "People",
  "Recruitment",
  "AI",
  "Marketing",
  "CX",
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.085, delayChildren: 0.12 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.95,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-950 text-cream-100"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0">
        <Image
          src={sitePhotos.homeHero.src}
          alt={sitePhotos.homeHero.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: sitePhotos.homeHero.position }}
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,18,12,0.97)_0%,rgba(7,18,12,0.78)_38%,rgba(7,18,12,0.54)_72%,rgba(7,18,12,0.62)_100%)] lg:hidden"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 hidden bg-[linear-gradient(100deg,rgba(7,18,12,0.96)_0%,rgba(7,18,12,0.87)_34%,rgba(7,18,12,0.34)_68%,rgba(7,18,12,0.58)_100%)] lg:block"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-forest-950 to-transparent"
          aria-hidden="true"
        />
        <div className="grain-overlay-dark" aria-hidden="true" />
      </div>

      <div className="page-shell relative z-10 flex flex-1 flex-col pb-8 pt-[112px] sm:pt-[128px] lg:pb-10 lg:pt-[156px]">
        <motion.div
          className="max-w-[760px]"
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
        >
          <motion.div variants={item}>
            <Eyebrow tone="light">A growing multi-sector group</Eyebrow>
          </motion.div>

          <h1
            id="hero-heading"
            className="mt-6 max-w-[10.5ch] text-[clamp(2.65rem,5.8vw,5.55rem)] font-medium leading-[0.94] tracking-[-0.055em] text-cream-50 sm:mt-7"
          >
            {headlineLines.map((line) => (
              <motion.span
                key={line.text}
                variants={item}
                className={
                  line.serif ? "serif-accent block text-sage-300" : "block"
                }
              >
                {line.text}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-[31rem] text-[15px] leading-[1.78] text-sage-100/85 sm:text-base sm:leading-[1.8]"
          >
            Williams Holdings is a growing group of businesses creating
            opportunities and making life and work easier for people and
            organisations.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10"
          >
            <Button href="/services" variant="light">
              Explore Our Services
            </Button>
            <Button href="/contact" variant="outline-light">
              Contact Us
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-auto pt-16 sm:pt-20 lg:pt-24"
        >
          <div className="flex flex-col gap-5 border-t border-cream-100/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-sage-200/65 sm:text-[9px]">
              <Globe2 className="h-3.5 w-3.5 shrink-0 text-sage-300" strokeWidth={1.5} />
              {sectorItems.map((sector, index) => (
                <span key={sector} className="inline-flex items-center gap-3">
                  {sector}
                  {index < sectorItems.length - 1 ? (
                    <span className="h-[3px] w-[3px] rounded-full bg-sage-300/40" />
                  ) : null}
                </span>
              ))}
            </div>

            <a
              href="#introduction"
              className="group inline-flex shrink-0 items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-sage-200/70 transition-colors hover:text-cream-50"
            >
              Scroll to explore
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream-100/25 transition-all duration-500 group-hover:border-cream-100/60 group-hover:bg-cream-100/10">
                <MoveDown className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      <motion.aside
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-10 top-1/2 z-10 hidden w-[248px] -translate-y-1/2 border border-cream-100/20 bg-forest-950/45 p-5 backdrop-blur-md xl:block"
        aria-label="Global outlook"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream-100/20 text-sage-300">
            <Globe2 className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
          <span className="font-serif text-sm italic text-sage-300/70">08</span>
        </div>
        <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-sage-300/75">
          Global outlook
        </p>
        <p className="mt-2 text-[13px] leading-[1.65] text-cream-100/80">
          A global outlook, with particular attention to the African market.
        </p>
        <p className="mt-4 border-t border-cream-100/15 pt-3 text-[8px] uppercase tracking-[0.18em] text-sage-300/55">
          One group · Eight disciplines
        </p>
      </motion.aside>

      <a
        href="#introduction"
        className="sr-only focus:not-sr-only focus:absolute focus:bottom-4 focus:left-4 focus:z-20 focus:bg-cream-100 focus:px-4 focus:py-3 focus:text-[11px] focus:font-semibold focus:uppercase focus:tracking-widest focus:text-forest-950"
        aria-label="Skip to the introduction"
      >
        Skip to introduction
        <ArrowDown className="ml-2 inline h-3 w-3" aria-hidden="true" />
      </a>
    </section>
  );
}
