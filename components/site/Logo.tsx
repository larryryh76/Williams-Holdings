import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  inverse?: boolean;
  plate?: boolean;
  className?: string;
  imageClassName?: string;
  href?: string | null;
  showWordmark?: boolean;
  onClick?: () => void;
};

export function Logo({
  inverse = false,
  plate = false,
  className,
  imageClassName,
  href = "/",
  showWordmark = true,
  onClick,
}: LogoProps) {
  const mark = (
    <span
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full",
        plate && "bg-cream-100 p-1.5 shadow-[0_12px_30px_-16px_rgba(0,0,0,0.55)]",
      )}
    >
      <Image
        src="/brand/williams-holdings-emblem.png"
        alt="Williams Holdings emblem"
        width={534}
        height={672}
        sizes="64px"
        className={cn(
          "h-12 w-auto object-contain sm:h-[54px]",
          plate && "rounded-full",
          imageClassName,
        )}
      />
    </span>
  );

  const inner = (
    <span className={cn("inline-flex items-center gap-3", className)}>
      {mark}
      {showWordmark ? (
        <span
          className={cn(
            "flex flex-col text-[10px] font-extrabold leading-[1.18] tracking-[0.22em] sm:text-[11px]",
            inverse ? "text-cream-100" : "text-ink",
          )}
          aria-hidden="true"
        >
          <span>WILLIAMS</span>
          <span>HOLDINGS</span>
        </span>
      ) : null}
    </span>
  );

  if (!href) return inner;

  return (
    <Link
      href={href}
      aria-label="Williams Holdings — home"
      className="inline-flex rounded-full transition-opacity duration-300 hover:opacity-85"
      onClick={onClick}
    >
      {inner}
    </Link>
  );
}
