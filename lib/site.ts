const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

/**
 * Set NEXT_PUBLIC_SITE_URL (see .env.example) before deploying so that canonical
 * URLs, Open Graph URLs, robots.txt and the sitemap point at the live domain.
 */
export const siteUrl = configuredSiteUrl || "http://localhost:3000";
export const hasConfiguredSiteUrl = Boolean(configuredSiteUrl);

/**
 * Official Williams Holdings contact details. Environment variables can override
 * them, but the approved details are the default so they are always present in
 * the site's contact surfaces.
 */
const DEFAULT_CONTACT_EMAIL = "info.williamsholdings01@gmail.com";
const DEFAULT_CONTACT_PHONE = "+2349163837633";

export const siteConfig = {
  name: "Williams Holdings",
  shortName: "Williams Holdings",
  description:
    "Williams Holdings is a growing group of businesses creating opportunities and making life and work easier for people and organisations.",
  tagline: "Building businesses that solve real human problems.",
  locale: "en_GB",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL,
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || DEFAULT_CONTACT_PHONE,
    location: process.env.NEXT_PUBLIC_CONTACT_LOCATION?.trim() || "",
  },
};

export type SocialIcon = "linkedin" | "instagram" | "facebook" | "tiktok" | "x";

export type SocialProfile = {
  label: string;
  href: string;
  icon: SocialIcon;
};

/**
 * Verified official Williams Holdings profiles. These URLs are used exactly as
 * supplied, including the Facebook and TikTok share links.
 */
export const socialProfiles: SocialProfile[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/williamsholdings/",
    icon: "linkedin",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/williams_holdings",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1LZ4wC2XzC/",
    icon: "facebook",
  },
  {
    label: "TikTok",
    href: "https://vm.tiktok.com/ZS95dSTGB6yB1-9Uf0W/",
    icon: "tiktok",
  },
  {
    label: "X",
    href: "https://x.com/The_W_Holdings",
    icon: "x",
  },
];

export const navigation = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const sectorSummary =
  "Technology · Training & Education · Mentorship & Coaching · Recruitment & Staffing · AI Solutions · Social Media Management · Business Consultancy · Customer Service Solutions";

export const contactDetails = siteConfig.contact;

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
