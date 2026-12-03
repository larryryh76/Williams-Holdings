import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { sitePhotos } from "@/lib/photography";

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
    <section className="relative overflow-hidden bg-cream-100">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-forest-950/10"
        aria-hidden="true"
      />
      <div className="page-shell relative z-[2] py-20 sm:py-24 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>04 / Vision &amp; mission</Eyebrow>
              <h2 className="mt-6 max-w-[12ch] text-[clamp(2.8rem,5vw,4.8rem)] font-medium leading-[0.98] tracking-[-0.045em] text-forest-950">
                An empire of businesses, built around{" "}
                <span className="serif-accent text-forest-700">real needs.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-9 border-t border-forest-950/15 pt-6">
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-forest-700">
                  Our vision
                </p>
                <blockquote className="mt-3 max-w-xl font-serif text-[clamp(1.5rem,2.5vw,2.15rem)] italic leading-[1.28] text-forest-950">
                  To build an empire of businesses that solve real human
                  problems, create opportunities and make life and work easier
                  for people and organisations.
                </blockquote>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 border-t border-forest-950/15 pt-6">
                <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-forest-700">
                  Our mission
                </p>
                <p className="mt-3 max-w-xl text-[15px] leading-[1.8] text-ink-soft">
                  To deliver practical, high-quality services across all eight
                  disciplines — Technology; Training & Education; Mentorship &
                  Coaching; Recruitment & Staffing; AI Solutions; Social Media
                  Management; Business Consultancy; and Customer Service
                  Solutions — creating lasting value for individuals, businesses
                  and communities.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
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

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <figure className="relative">
                <div className="relative aspect-[4/5] overflow-hidden bg-forest-900 shadow-soft">
                  <Image
                    src={sitePhotos.homeVision.src}
                    alt={sitePhotos.homeVision.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    quality={82}
                    className="object-cover"
                    style={{ objectPosition: sitePhotos.homeVision.position }}
                  />
                  <div
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,20,13,0.82)_0%,rgba(8,20,13,0.05)_45%,transparent_72%)]"
                    aria-hidden="true"
                  />
                  <div className="absolute left-5 top-5 flex items-center gap-2 border border-cream-100/30 bg-forest-950/35 px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-cream-100/80 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-sage-300" aria-hidden="true" />
                    One group · Eight disciplines
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-cream-100">
                    <p className="max-w-[16rem] font-serif text-[1.5rem] italic leading-[1.24] text-cream-50">
                      A conversation about what comes next.
                    </p>
                  </figcaption>
                </div>

                <div className="absolute -bottom-7 -right-3 hidden w-[9.5rem] overflow-hidden border-[6px] border-cream-100 shadow-[0_22px_55px_-28px_rgba(8,20,13,0.55)] sm:block lg:-right-6 lg:w-[11rem]">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={sitePhotos.homeVisionInset.src}
                      alt={sitePhotos.homeVisionInset.alt}
                      fill
                      sizes="180px"
                      quality={80}
                      className="object-cover"
                      style={{ objectPosition: sitePhotos.homeVisionInset.position }}
                    />
                  </div>
                </div>
              </figure>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid border-t border-forest-950/15 sm:mt-24 md:grid-cols-5">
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
