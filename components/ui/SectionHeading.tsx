import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "dark",
  align = "left",
  className,
  action,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between",
        align === "center" && "items-center text-center lg:flex-col lg:items-center",
        className,
      )}
    >
      <Reveal className="max-w-3xl">
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2
          className={cn(
            "mt-5 text-balance text-[clamp(2.35rem,5vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.04em]",
            tone === "light" ? "text-cream-50" : "text-ink",
          )}
        >
          {title}
        </h2>
      </Reveal>
      <div
        className={cn(
          "flex flex-col items-start gap-6 lg:max-w-[25rem] lg:items-end",
          align === "center" && "items-center text-center lg:max-w-xl lg:items-center",
        )}
      >
        {intro ? (
          <Reveal delay={0.1}>
            <p
              className={cn(
                "max-w-md text-[15px] leading-[1.75]",
                tone === "light" ? "text-sage-200/75" : "text-ink-soft",
              )}
            >
              {intro}
            </p>
          </Reveal>
        ) : null}
        {action ? <Reveal delay={0.16}>{action}</Reveal> : null}
      </div>
    </div>
  );
}
