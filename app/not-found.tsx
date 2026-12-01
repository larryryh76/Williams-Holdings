import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

const links = [
  { label: "Home", href: "/", copy: "Return to the Williams Holdings homepage." },
  {
    label: "Services",
    href: "/services",
    copy: "Explore the eight capabilities across the group.",
  },
  {
    label: "Contact",
    href: "/contact",
    copy: "Start a conversation with our team.",
  },
];

export default function NotFound() {
  return (
    <section className="light-atmosphere relative isolate flex min-h-[78svh] items-center overflow-hidden pb-16 pt-[120px] lg:pt-[150px]">
      <div className="grain-overlay" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-48 top-1/2 h-[44rem] w-[44rem] -translate-y-1/2 rounded-full border border-forest-950/[0.08]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full border border-forest-950/[0.06]"
        aria-hidden="true"
      />

      <div className="page-shell relative z-[2]">
        <div className="max-w-2xl">
          <Eyebrow>Error 404</Eyebrow>
          <p
            className="mt-8 font-serif text-[clamp(6rem,17vw,13rem)] italic leading-[0.78] tracking-[-0.06em] text-forest-800/25"
            aria-hidden="true"
          >
            404
          </p>
          <h1 className="mt-6 text-[clamp(2.5rem,5.4vw,5rem)] font-medium leading-[0.98] tracking-[-0.045em] text-forest-950">
            This page has moved{" "}
            <span className="serif-accent text-forest-700">off the map.</span>
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-ink-soft sm:text-base">
            The page you were looking for is not here. It may have moved, or the
            address may be incomplete.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/" withArrow={false}>
              <span className="inline-flex items-center gap-2">
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.7} />
                Back to home
              </span>
            </Button>
            <Button href="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>

        <div className="mt-16 grid max-w-3xl border-t border-forest-950/12 sm:mt-20 sm:grid-cols-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group border-b border-forest-950/12 py-5 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
            >
              <span className="flex items-center justify-between gap-3 text-[13px] font-medium text-forest-950">
                {link.label}
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-forest-600 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </span>
              <span className="mt-2 block text-[12px] leading-relaxed text-ink-muted/80">
                {link.copy}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
