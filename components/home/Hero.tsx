"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Globe2, MoveDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Globe } from "@/components/globe/Globe";

const headlineLines = [
  { text: "Building", serif: false },
  { text: "Businesses", serif: false },
  { text: "That Solve", serif: false },
  { text: "Real Human", serif: true },
  { text: "Problems.", serif: true },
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
      transition: { staggerChildren: 0.09, delayChildren: 0.1 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      className="hero-atmosphere relative isolate overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="grain-overlay" aria-hidden="true" />

      {/* atmospheric framing */}
      <div
        className="pointer-events-none absolute left-1/2 top-[62%] hidden h-[72vw] max-h-[1080px] w-[72vw] max-w-[1080px] -translate-x-[16%] -translate-y-1/2 rounded-full border border-forest-950/[0.09] lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[62%] hidden h-[59vw] max-h-[880px] w-[59vw] max-w-[880px] -translate-x-[16%] -translate-y-1/2 rounded-full border border-forest-950/[0.07] lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(247,248,238,0.34),transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-14%] top-[4%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(237,242,226,0.42),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="page-shell relative z-10 pb-16 pt-[96px] sm:pt-[106px] lg:min-h-[calc(100svh-84px)] lg:pb-20 lg:pt-[132px]">
        <div className="relative grid items-center lg:grid-cols-12">
          <motion.div
            className="relative z-20 lg:col-span-6 xl:col-span-5 xl:col-start-1"
            variants={container}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
          >
            <motion.div variants={item}>
              <Eyebrow>A growing multi-sector group</Eyebrow>
            </motion.div>

            <h1
              id="hero-heading"
              className="mt-6 max-w-[11ch] text-[clamp(2.8rem,6.1vw,5.5rem)] font-medium leading-[0.93] tracking-[-0.055em] text-forest-950 sm:mt-7"
            >
              {headlineLines.map((line) => (
                <motion.span
                  key={line.text}
                  variants={item}
                  className={
                    line.serif
                      ? "serif-accent block text-forest-800"
                      : "block"
                  }
                >
                  {line.text}
                </motion.span>
              ))}
            </h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-[28rem] text-[15px] leading-[1.75] text-forest-950/72 sm:text-base sm:leading-[1.8]"
            >
              Williams Holdings is a growing group of businesses creating
              opportunities and making life and work easier for people and
              organisations.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9"
            >
              <Button href="/services">Explore Our Services</Button>
              <Button href="/contact" variant="outline">
                Contact Us
              </Button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-forest-950/15 pt-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-forest-950/60 sm:mt-14 sm:text-[10px]"
            >
              <Globe2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
              {sectorItems.map((sector, index) => (
                <span key={sector} className="inline-flex items-center gap-3">
                  {sector}
                  {index < sectorItems.length - 1 ? (
                    <span className="h-[3px] w-[3px] rounded-full bg-forest-950/30" />
                  ) : null}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <div className="relative z-10 mx-auto mt-4 w-[112%] max-w-[620px] sm:mt-8 sm:w-[92%] lg:absolute lg:right-[-6.5%] lg:top-1/2 lg:mt-0 lg:w-[57vw] lg:max-w-[820px] lg:-translate-y-1/2 xl:right-[-3.5%] xl:w-[56vw]">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.955 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
            >
              <div className="relative">
                <span className="sr-only">
                  Animated globe showing global connection points across Africa,
                  Europe, the Americas, the Middle East and Asia.
                </span>
                <Globe />

                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1 top-[16%] hidden rounded-sm border border-cream-50/60 bg-cream-50/65 px-4 py-3 shadow-[0_16px_50px_-28px_rgba(20,43,27,0.45)] backdrop-blur-md xl:block"
                >
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-forest-800">
                    One group · Eight disciplines
                  </p>
                  <p className="mt-1.5 max-w-[12rem] text-[12px] leading-relaxed text-ink/75">
                    Technology, education, people and growth — connected.
                  </p>
                </motion.div>

                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.02, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-[13%] right-4 hidden rounded-sm border border-cream-50/60 bg-cream-50/70 px-4 py-3 shadow-[0_16px_50px_-28px_rgba(20,43,27,0.4)] backdrop-blur-md lg:block xl:right-0"
                >
                  <span className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-forest-800">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-600 opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest-700" />
                    </span>
                    Global outlook
                  </span>
                  <p className="mt-1.5 max-w-[11.5rem] text-[12px] leading-relaxed text-ink/75">
                    Built for individuals and organisations.
                  </p>
                </motion.div>

                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-[14%] left-2 flex items-center gap-2 rounded-full border border-cream-50/50 bg-cream-50/55 px-3 py-2 backdrop-blur-md sm:left-[4%] lg:hidden"
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-600 opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest-700" />
                  </span>
                  <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-forest-900">
                    Africa · Global outlook
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="absolute bottom-[5%] left-5 hidden items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-forest-950/50 lg:flex xl:left-16"
          aria-hidden="true"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-forest-950/20">
            <MoveDown className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
          Scroll to explore
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f7f5ec]/55 to-transparent lg:h-32"
        aria-hidden="true"
      />
    </section>
  );
}
