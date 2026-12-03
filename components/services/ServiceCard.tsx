import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Service } from "@/lib/services";
import { getServicePhotography } from "@/lib/photography";
import { cn } from "@/lib/utils";
import { ServiceIcon } from "./ServiceIcon";

type ServiceCardProps = {
  service: Service;
  variant?: "dark" | "light";
  className?: string;
};

export function ServiceCard({
  service,
  variant = "dark",
  className,
}: ServiceCardProps) {
  const photo = getServicePhotography(service.slug).hero;
  const isDark = variant === "dark";

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "service-card group relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden border p-6 text-cream-100 transition-[transform,border-color] duration-500 ease-out-expo hover:-translate-y-1 sm:min-h-[400px] sm:p-7",
        isDark ? "border-white/[0.09]" : "border-forest-950/10",
        className,
      )}
      style={{ "--accent": service.accent } as CSSProperties}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
        quality={80}
        className="object-cover transition-transform duration-[1100ms] ease-out-expo group-hover:scale-[1.045]"
        style={{ objectPosition: photo.position }}
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,18,12,0.96)_0%,rgba(7,18,12,0.72)_42%,rgba(7,18,12,0.28)_76%,rgba(7,18,12,0.38)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-forest-950/15 transition-colors duration-700 group-hover:bg-forest-950/0"
        aria-hidden="true"
      />
      <div className="grain-overlay-dark" aria-hidden="true" />

      <div className="relative z-[1] flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/25 bg-forest-950/25 text-cream-100 backdrop-blur-sm">
          <ServiceIcon motif={service.motif} className="h-[19px] w-[19px]" />
        </span>
        <span className="font-serif text-lg italic tracking-wide text-cream-100/55">
          {service.number}
        </span>
      </div>

      <div className="relative z-[1] mt-16">
        <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-sage-300/80">
          {service.discipline}
        </p>
        <h3 className="mt-2 max-w-[15rem] text-[1.4rem] font-medium leading-[1.14] tracking-[-0.02em] text-cream-50 sm:text-[1.5rem]">
          {service.title}
        </h3>
        <p className="mt-3 max-w-[17rem] text-[13.5px] leading-[1.65] text-sage-100/75">
          {service.shortDescription}
        </p>
        <span className="mt-7 flex items-center justify-between border-t border-cream-100/20 pt-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-cream-100/70 transition-colors duration-500 group-hover:text-cream-50">
          Explore service
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cream-100/30 transition-all duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-cream-100/60 group-hover:bg-cream-100/10">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </span>
        </span>
      </div>

      <span
        className="absolute bottom-0 left-0 z-[2] h-[2px] w-full origin-left scale-x-0 bg-[color:var(--accent)] transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
        aria-hidden="true"
      />
    </Link>
  );
}
