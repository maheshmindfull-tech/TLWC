/** Facts (phone, email, hours) from current salon contact info. Layout/copy from Figma. */
export const site = {
  name: "TLWC | Tira Lounge Salon & Medspa",
  shortName: "TLWC",
  legalName: "Tira Lounge Salon & Medspa",
  tagline: "Tira Lounge Salon & Medspa",
  blurb:
    "Where luxury meets expertise. We create beautiful transformations with care, precision and passion.",
  slogan: "Beauty That Inspires Confidence.",
  phone: "9058244949",
  phoneDisplay: "905-824-4949",
  email: "info@tlwccanada.ca",
  locationLabel: "Winston Churchill",
  plaza: "Aquitaine Plaza",
  addressLines: [
    "Unit A01004A, 6750",
    "Winston Churchill Blvd.,",
    "Aquitaine Plaza,",
    "Mississauga, ON L5N 4C4",
  ],
  address: "Unit A01004A, 6750 Winston Churchill Blvd, Aquitaine Plaza, Mississauga, ON L5N 4C4",
  web: "tlwccanada.ca",
  url: "https://tlwccanada.ca",
  ogImage: "/images/og-default.jpg",
  facebookUrl: "https://www.facebook.com/profile.php?id=61592059585755",
  instagramUrl: "https://www.instagram.com/tlwc.canada/",
  mapsUrl:
    "https://maps.google.com/?q=6750+Winston+Churchill+Blvd,+Mississauga,+ON+L5N+4C4",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=6750+Winston+Churchill+Blvd,+Mississauga,+ON+L5N+4C4&hl=en&z=15&output=embed",
  /** Salon pin at Aquitaine Plaza (6750 Winston Churchill) — not neighbouring restaurants. */
  geo: {
    latitude: 43.58296154800745,
    longitude: -79.76509609667825,
  },
  hours: [
    { days: "Mon", time: "Closed" },
    { days: "Tue – Fri", time: "10:00 AM – 7:00 PM" },
    { days: "Sat", time: "9:30 AM – 6:00 PM" },
    { days: "Sun", time: "Closed" },
  ],
  tiktokUrl: "https://www.tiktok.com/",
  youtubeUrl: "https://www.youtube.com/",
  ticker: [
    "ADVANCED LASER TECHNOLOGY",
    "EXPERT SKIN SPECIALISTS",
    "TRUSTED ACROSS 12 GTA LOCATIONS",
    "CANADA’S SMARTEST AESTHETICS CHOICE",
    "MEDICAL-GRADE TREATMENTS",
  ],
  nav: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Membership", href: "/membership" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;

export const membershipTiers = [
  "Silver Membership",
  "Gold Membership",
  "Platinum Membership",
  "Black Membership",
] as const;

/** Apex canonical URL. Never use www. */
export function pageUrl(pathname: string): string {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path === "/" ? site.url : `${site.url}${path}`;
}

export function assetUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
