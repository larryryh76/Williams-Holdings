import { Mail, MapPin, Phone } from "lucide-react";
import { contactDetails, phoneHref } from "@/lib/site";
import { cn } from "@/lib/utils";

type ContactDetailsProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function ContactDetails({
  tone = "dark",
  className,
}: ContactDetailsProps) {
  const isLight = tone === "light";

  const rows = [
    contactDetails.email
      ? {
          label: "Email Address",
          value: contactDetails.email,
          href: `mailto:${contactDetails.email}`,
          icon: Mail,
        }
      : null,
    contactDetails.phone
      ? {
          label: "Phone Number",
          value: contactDetails.phone,
          href: phoneHref(contactDetails.phone),
          icon: Phone,
        }
      : null,
    contactDetails.location
      ? {
          label: "Office",
          value: contactDetails.location,
          href: null,
          icon: MapPin,
        }
      : null,
  ].filter(Boolean) as {
    label: string;
    value: string;
    href: string | null;
    icon: typeof Mail;
  }[];

  if (rows.length === 0) return null;

  return (
    <div className={cn("space-y-5", className)}>
      {rows.map((row) => {
        const Icon = row.icon;
        return (
          <div key={row.label} className="flex gap-3.5">
            <span
              className={cn(
                "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
                isLight
                  ? "border-cream-100/20 text-sage-300"
                  : "border-forest-950/12 text-forest-700",
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <p
                className={cn(
                  "text-[10px] font-semibold uppercase tracking-[0.2em]",
                  isLight ? "text-sage-400" : "text-ink-muted",
                )}
              >
                {row.label}
              </p>
              {row.href ? (
                <a
                  href={row.href}
                  className={cn(
                    "mt-1 block break-words text-sm transition-colors",
                    isLight
                      ? "text-cream-100 hover:text-sage-300"
                      : "text-ink hover:text-forest-700",
                  )}
                >
                  {row.value}
                </a>
              ) : (
                <p
                  className={cn(
                    "mt-1 break-words text-sm",
                    isLight ? "text-cream-100" : "text-ink",
                  )}
                >
                  {row.value}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
