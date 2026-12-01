import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Service } from "@/lib/services";
import { cn } from "@/lib/utils";
import { ServiceIcon } from "./ServiceIcon";
import { ServiceMotif } from "./ServiceMotif";

type ServiceCardProps = {
  service: Service;
  variant?: "dark" | "light";
  className?: string;
};

export function ServiceCard({ service, variant = "dark", className }: ServiceCardProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "service-card group relative flex h-full min-h-[284px] flex-col justify-between overflow-hidden border p-6 transition-[transform,border-color,background-color] duration-500 ease-out-expo sm:p-7",
        isDark
          ? "border-white/[0.09] bg-white/[0.025] text-cream-100 hover:-translate-y-1 hover:bg-white/[0.045]"
          : "border-forest-950/10 bg-cream-50/55 text-ink hover:-translate-y-1 hover:bg-cream-50",
        className,
      )}
      style={{ "--accent": service.accent } as CSSProperties}
    >
      <span
        className="service-card-motif pointer-events-none absolute -right-8 -top-5 h-44 w-44 opacity-[0.12] transition-[opacity,transform] duration-700 ease-out-expo group-hover:scale-105 group-hover:opacity-25"
        style={{ color: service.accent }}
        aria-hidden="true"
      >
        <ServiceMotif motif={service.motif} />
      </span>

      <div className="relative z-[1] flex items-start justify-between gap-4">
        <span
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full border",
            isDark ? "border-white/15 bg-white/[0.04]" : "border-forest-950/15 bg-white/50",
          )}
          style={{ color: service.accent }}
        >
          <ServiceIcon motif={service.motif} className="h-[19px] w-[19px]" />
        </span>
        <span
          className={cn(
            "font-serif text-lg italic tracking-wide",
            isDark ? "text-cream-100/35" : "text-forest-950/35",
          )}
        >
          {service.number}
        </span>
      </div>

      <div className="relative z-[1] mt-10">
        <h3 className="max-w-[15rem] text-[1.35rem] font-medium leading-[1.15] tracking-[-0.02em] sm:text-[1.45rem]">
          {service.title}
        </h3>
        <p
          className={cn(
            "mt-3 max-w-[17rem] text-[13.5px] leading-[1.65]",
            isDark ? "text-sage-200/70" : "text-ink-soft/80",
          )}
        >
          {service.shortDescription}
        </p>
        <span
          className={cn(
            "mt-7 flex items-center justify-between border-t pt-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-500",
            isDark
              ? "border-white/10 text-cream-100/65 group-hover:text-cream-50"
              : "border-forest-950/10 text-forest-800",
          )}
        >
          Explore service
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-current/25 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </span>
        </span>
      </div>

      <span
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[color:var(--accent)] transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
        aria-hidden="true"
      />
    </Link>
  );
}
