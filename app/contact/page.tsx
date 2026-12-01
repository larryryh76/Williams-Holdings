import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  FileText,
  MessageSquare,
} from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig, socialProfiles } from "@/lib/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactDetails } from "@/components/site/ContactDetails";
import { SocialLinks } from "@/components/site/SocialLinks";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Williams Holdings. Whether you want to learn a skill, hire talent, build a solution or grow your business, we would love to hear from you.",
  path: "/contact",
  keywords: [
    "contact Williams Holdings",
    "Williams Holdings enquiry",
    "hire talent",
    "submit CV",
    "business enquiry",
  ],
});

type ContactPageProps = {
  searchParams: Promise<{
    service?: string | string[];
    intent?: string | string[];
  }>;
};

const pathways = [
  {
    label: "General enquiry",
    copy: "Ask about any of our eight services.",
    href: "#enquiry-form",
    icon: MessageSquare,
  },
  {
    label: "Hire talent",
    copy: "Tell us about the role you need to fill.",
    href: "/contact?service=recruitment-staffing&intent=hire#enquiry-form",
    icon: BriefcaseBusiness,
  },
  {
    label: "Submit your CV",
    copy: "Introduce yourself and share your profile.",
    href: "/contact?service=recruitment-staffing&intent=cv#enquiry-form",
    icon: FileText,
  },
];

function FormSkeleton() {
  return (
    <div
      id="enquiry-form"
      className="min-h-[620px] scroll-mt-28 border border-forest-950/12 bg-cream-50 p-6 sm:p-8 lg:p-10"
      aria-hidden="true"
    >
      <div className="h-2.5 w-28 bg-forest-950/10" />
      <div className="mt-5 h-10 w-2/3 bg-forest-950/10" />
      <div className="mt-4 h-3.5 w-full max-w-md bg-forest-950/[0.07]" />
      <div className="mt-9 grid gap-5 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index}>
            <div className="h-2.5 w-24 bg-forest-950/10" />
            <div className="mt-3 h-[50px] w-full border border-forest-950/10 bg-cream-100/60" />
          </div>
        ))}
      </div>
      <div className="mt-5 h-[170px] w-full border border-forest-950/10 bg-cream-100/60" />
      <div className="mt-8 flex justify-end">
        <div className="h-11 w-40 rounded-full bg-forest-950/10" />
      </div>
    </div>
  );
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialService =
    typeof params.service === "string" ? params.service : "";
  const initialIntent = typeof params.intent === "string" ? params.intent : "";

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Williams Holdings",
    description:
      "Get in touch with Williams Holdings about technology, education, people development, recruitment, AI, marketing, consultancy or customer experience.",
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      email: siteConfig.contact.email || undefined,
      telephone: siteConfig.contact.phone || undefined,
      address: siteConfig.contact.location || undefined,
      sameAs: socialProfiles.map((profile) => profile.href),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <section className="light-atmosphere relative overflow-hidden pb-14 pt-[104px] sm:pb-16 lg:pb-20 lg:pt-[132px]">
        <div className="grain-overlay" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-44 top-24 h-[38rem] w-[38rem] rounded-full border border-forest-950/[0.08]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-44 h-[27rem] w-[27rem] rounded-full border border-forest-950/[0.06]"
          aria-hidden="true"
        />

        <div className="page-shell relative z-[2]">
          <Breadcrumbs items={[{ label: "Contact" }]} className="mb-10 lg:mb-14" />

          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Eyebrow>Contact Williams Holdings</Eyebrow>
              <h1 className="mt-6 max-w-[11ch] text-[clamp(3rem,7vw,6.6rem)] font-medium leading-[0.93] tracking-[-0.05em] text-forest-950">
                Get in <span className="serif-accent text-forest-700">Touch</span>
              </h1>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <p className="max-w-md text-[16px] leading-[1.8] text-ink-soft sm:text-[17px]">
                  Whether you want to learn a skill, hire talent, build a solution
                  or grow your business, we would love to hear from you.
                </p>
                <a
                  href="#enquiry-form"
                  className="group mt-7 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-800"
                >
                  Start your enquiry
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-forest-950/20 transition-all duration-500 group-hover:bg-forest-950 group-hover:text-cream-50">
                    <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </span>
                </a>
              </Reveal>
            </div>
          </div>

          <div className="mt-12 grid border-t border-forest-950/12 pt-6 sm:grid-cols-3 sm:gap-6">
            {pathways.map((pathway, index) => {
              const Icon = pathway.icon;
              return (
                <Reveal key={pathway.label} delay={index * 0.05}>
                  <Link
                    href={pathway.href}
                    className="group flex h-full items-start gap-3 border-b border-forest-950/10 py-4 sm:border-b-0 sm:py-0"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest-950/15 text-forest-700 transition-colors duration-500 group-hover:bg-forest-950 group-hover:text-cream-50">
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                    <span>
                      <span className="flex items-center gap-2 text-[13px] font-medium text-forest-950">
                        {pathway.label}
                        <ArrowUpRight
                          className="h-3 w-3 text-forest-600 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          strokeWidth={1.6}
                        />
                      </span>
                      <span className="mt-1 block text-[12px] leading-relaxed text-ink-muted/80">
                        {pathway.copy}
                      </span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-cream-100">
        <div className="page-shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <Suspense fallback={<FormSkeleton />}>
                <ContactForm
                  key={`${initialService}-${initialIntent}`}
                  fallbackEmail={siteConfig.contact.email}
                  initialService={initialService}
                />
              </Suspense>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-28">
                <div className="border-t border-forest-950/15 pt-6">
                  <Eyebrow>Direct contact</Eyebrow>
                  <p className="mt-4 text-[13.5px] leading-[1.75] text-ink-soft">
                    Reach Williams Holdings directly by phone or email. For
                    recruitment enquiries, choose Hire talent or Submit your CV so
                    we can direct your enquiry appropriately.
                  </p>
                  <ContactDetails className="mt-6" />
                </div>

                <div className="mt-9 border-t border-forest-950/15 pt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-700">
                    Follow
                  </p>
                  <SocialLinks className="mt-3" />
                </div>

                <div className="mt-9 border-t border-forest-950/15 pt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-700">
                    What to include
                  </p>
                  <ul className="mt-4 space-y-3">
                    {[
                      "What you are trying to achieve",
                      "The service area that fits best",
                      "Any timeline or context we should know",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[13px] leading-relaxed text-ink-soft"
                      >
                        <span
                          className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-forest-500"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 border-t border-forest-950/15 pt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-700">
                    Recruitment
                  </p>
                  <div className="mt-4 space-y-3">
                    <Link
                      href="/contact?service=recruitment-staffing&intent=hire"
                      className="group flex items-center justify-between gap-4 border border-forest-950/12 bg-cream-50/60 px-4 py-3 text-[12.5px] text-ink-soft transition-colors hover:border-forest-950/30 hover:text-forest-950"
                    >
                      Hire talent
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-forest-600 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </Link>
                    <Link
                      href="/contact?service=recruitment-staffing&intent=cv"
                      className="group flex items-center justify-between gap-4 border border-forest-950/12 bg-cream-50/60 px-4 py-3 text-[12.5px] text-ink-soft transition-colors hover:border-forest-950/30 hover:text-forest-950"
                    >
                      Submit your CV
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-forest-600 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </div>
                </div>

                <div className="mt-9 border-t border-forest-950/15 pt-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-700">
                    Explore first
                  </p>
                  <Link
                    href="/services"
                    className="group mt-3 inline-flex items-center gap-2 text-[13px] text-forest-900"
                  >
                    View all eight services
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.6}
                    />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
