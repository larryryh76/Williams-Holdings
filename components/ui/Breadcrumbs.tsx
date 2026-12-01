import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type BreadcrumbsProps = {
  items: { label: string; href?: string }[];
  tone?: "dark" | "light";
  className?: string;
};

export function Breadcrumbs({ items, tone = "dark", className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-[10px] uppercase tracking-[0.16em]", className)}>
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link
            href="/"
            className={cn(
              "transition-colors",
              tone === "light"
                ? "text-sage-300/60 hover:text-cream-50"
                : "text-ink-muted hover:text-forest-800",
            )}
          >
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <ChevronRight
              className={cn(
                "h-3 w-3",
                tone === "light" ? "text-sage-400/40" : "text-ink-muted/40",
              )}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {item.href ? (
              <Link
                href={item.href}
                className={cn(
                  "transition-colors",
                  tone === "light"
                    ? "text-sage-300/60 hover:text-cream-50"
                    : "text-ink-muted hover:text-forest-800",
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={cn(
                  "font-semibold",
                  tone === "light" ? "text-cream-100" : "text-forest-900",
                )}
                aria-current="page"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
