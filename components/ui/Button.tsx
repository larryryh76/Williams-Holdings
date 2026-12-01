import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "outline" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  withArrow?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  target?: string;
  rel?: string;
  id?: string;
  loading?: boolean;
  "aria-label"?: string;
  "aria-describedby"?: string;
};

const variants: Record<Variant, string> = {
  primary:
    "border border-forest-900 bg-forest-800 text-cream-50 hover:border-forest-950 hover:bg-forest-950",
  light:
    "border border-transparent bg-cream-100 text-forest-950 hover:bg-white",
  outline:
    "border border-forest-950/25 bg-transparent text-forest-950 hover:border-forest-950 hover:bg-forest-950 hover:text-cream-50",
  "outline-light":
    "border border-cream-100/30 bg-white/[0.03] text-cream-50 hover:border-cream-100/70 hover:bg-cream-100 hover:text-forest-950",
  ghost:
    "border border-transparent bg-transparent text-current hover:bg-forest-900/[0.06]",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2.5 text-[11px]",
  md: "px-6 py-3.5 text-[12px] sm:text-[13px]",
  lg: "px-7 py-4 text-[13px] sm:px-8 sm:py-[1.1rem] sm:text-sm",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  withArrow = true,
  type = "button",
  disabled,
  onClick,
  loading,
  target,
  rel,
  id,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
}: ButtonProps) {
  const classes = cn(
    "group inline-flex select-none items-center justify-center gap-3 rounded-full font-semibold uppercase tracking-[0.13em] transition-[background-color,border-color,color,transform] duration-500 ease-out-expo disabled:cursor-not-allowed disabled:opacity-55",
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <span className="button-arrow" aria-hidden="true">
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
        </span>
      ) : null}
    </>
  );

  if (href) {
    const isExternal = /^https?:\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target={target}
          rel={rel}
          id={id}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={classes}
        id={id}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        onClick={onClick}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      id={id}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      aria-busy={loading || undefined}
    >
      {content}
    </button>
  );
}
