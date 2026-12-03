import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig, phoneHref } from "@/lib/site";
import { sitePhotos } from "@/lib/photography";

export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden bg-forest-950 text-cream-100">
      <Image
        src={sitePhotos.homeCta.src}
        alt={sitePhotos.homeCta.alt}
        fill
        sizes="100vw"
        quality={80}
        className="object-cover"
        style={{ objectPosition: sitePhotos.homeCta.position }}
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(7,18,12,0.97)_0%,rgba(7,18,12,0.9)_42%,rgba(7,18,12,0.62)_78%,rgba(7,18,12,0.7)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 top-1/2 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full border border-cream-100/[0.09]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full border border-cream-100/[0.06]"
        aria-hidden="true"
      />
      <div className="grain-overlay-dark" aria-hidden="true" />

      <div className="page-shell relative z-[2] py-20 sm:py-24 lg:py-28">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <span className="eyebrow text-sage-300">
                <span className="eyebrow-line" aria-hidden="true" />
                06 / Start a conversation
              </span>
              <h2 className="mt-6 max-w-[17ch] text-[clamp(2.7rem,5.6vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.045em] text-cream-50">
                Ready to grow, hire, learn or{" "}
                <span className="serif-accent text-sage-300">build?</span>
              </h2>
              <p className="mt-6 max-w-xl text-[15px] leading-[1.8] text-sage-200/75 sm:text-base">
                Let&apos;s talk about how Williams Holdings can help.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href="/contact" variant="light" size="lg">
                  Contact Us
                </Button>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 px-1 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-sage-300 transition-colors hover:text-cream-50"
                >
                  Explore our services
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.6}
                  />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <div className="border border-cream-100/20 bg-forest-950/45 p-6 backdrop-blur-md sm:p-7">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-sage-300/75">
                  Direct contact
                </p>
                <div className="mt-5 space-y-4">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="group flex items-start gap-3 text-[13px] leading-[1.6] text-cream-100/85 transition-colors hover:text-cream-50"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage-300" strokeWidth={1.5} />
                    <span className="break-words">{siteConfig.contact.email}</span>
                  </a>
                  <a
                    href={phoneHref(siteConfig.contact.phone)}
                    className="group flex items-center gap-3 text-[13px] text-cream-100/85 transition-colors hover:text-cream-50"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-sage-300" strokeWidth={1.5} />
                    {siteConfig.contact.phone}
                  </a>
                </div>
                <p className="mt-5 border-t border-cream-100/15 pt-4 text-[10px] uppercase leading-[1.8] tracking-[0.16em] text-sage-300/55">
                  One group · Eight disciplines
                  <br />
                  Built around real needs
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between gap-6 border-t border-cream-100/10 pt-6 sm:mt-20">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-sage-300/70">
            Williams Holdings
          </p>
          <p className="hidden text-[9px] uppercase tracking-[0.18em] text-sage-300/50 sm:block">
            Technology · Education · People · AI · Growth
          </p>
        </div>
      </div>
    </section>
  );
}
