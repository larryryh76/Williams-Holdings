import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation, siteConfig } from "@/lib/site";
import { services } from "@/lib/services";
import { ContactDetails } from "./ContactDetails";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0a1410] text-cream-100">
      <div className="grain-overlay-dark" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-28 -top-56 h-[34rem] w-[34rem] rounded-full border border-cream-100/[0.06]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 -top-36 h-[26rem] w-[26rem] rounded-full border border-cream-100/[0.04]"
        aria-hidden="true"
      />

      <div className="page-shell relative z-[2] pb-8 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 lg:pr-10">
            <Link
              href="/"
              className="inline-flex items-center gap-4"
              aria-label="Williams Holdings — home"
            >
              <span className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-cream-100 p-3 shadow-[0_20px_45px_-22px_rgba(0,0,0,0.8)] sm:h-28 sm:w-28 sm:p-3.5">
                <Image
                  src="/brand/williams-holdings-emblem.png"
                  alt="Williams Holdings emblem"
                  width={534}
                  height={672}
                  sizes="112px"
                  className="h-full w-auto object-contain"
                />
              </span>
              <span className="flex flex-col text-[13px] font-extrabold leading-[1.2] tracking-[0.24em] sm:text-[15px]">
                <span>WILLIAMS</span>
                <span>HOLDINGS</span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-[1.75] text-sage-300/75">
              A growing, multi-sector business group creating opportunities and
              making life and work easier for people and organisations.
            </p>

            <div className="mt-7 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-sage-400">
              <span className="h-px w-7 bg-sage-500/50" aria-hidden="true" />
              Built around real needs
            </div>

            <div className="mt-7 border-t border-cream-100/10 pt-6">
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sage-400">
                Follow
              </h2>
              <SocialLinks tone="light" className="mt-4" />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sage-400">
              Company
            </h2>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-[13px] text-cream-100/75 transition-colors hover:text-cream-50"
                >
                  Home
                </Link>
              </li>
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[13px] text-cream-100/75 transition-colors hover:text-cream-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sage-400">
              Services
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex items-start gap-1.5 text-[12.5px] leading-snug text-cream-100/70 transition-colors hover:text-cream-50"
                  >
                    <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-sage-500/50 transition-colors group-hover:bg-sage-300" />
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sage-400">
              Contact
            </h2>
            <ContactDetails tone="light" className="mt-5 border-none bg-transparent p-0" />
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream-50"
            >
              Send an enquiry
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.6}
              />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream-100/10 pt-6 text-[10px] uppercase tracking-[0.16em] text-sage-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Williams Holdings. All rights reserved.</p>
          <p className="normal-case tracking-[0.04em] text-sage-400/80">
            {siteConfig.tagline}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-cream-100/60 transition-colors hover:text-cream-50"
          >
            Back to top
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </footer>
  );
}
