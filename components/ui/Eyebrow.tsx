import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
  withLine?: boolean;
};

export function Eyebrow({
  children,
  className,
  tone = "dark",
  withLine = true,
}: EyebrowProps) {
  return (
    <span
      className={cn(
        "eyebrow",
        tone === "light" ? "text-sage-200" : "text-forest-800",
        className,
      )}
    >
      {withLine ? <span className="eyebrow-line" aria-hidden="true" /> : null}
      <span>{children}</span>
    </span>
  );
}
