/**
 * Client data. Everything business-specific lives here or in src/content/.
 * One build = one company: edit this file per client.
 */

export type Theme = "livery" | "copper" | "clearwater";

/**
 * Optional fields (`?`) can be deleted or left `undefined`; every element that
 * shows them is then left out, along with any label or sentence built around them.
 */
export type SiteConfig = {
  name: string;
  legalName?: string;
  tagline?: string;
  description: string;
  founded?: number;
  logo: { text: string; mark: string };
  theme: Theme;
  colorMode: { default: "system" | "light" | "dark"; toggle: boolean };
  contact: {
    phone: string;
    phoneHref: string;
    email: string;
    sms?: string;
    whatsapp?: string;
    address?: {
      street?: string;
      city?: string;
      region?: string;
      postalCode?: string;
      country?: string;
    };
    mapEmbed?: string;
  };
  hours?: { days: string; time: string }[];
  emergency?: { enabled: boolean; label: string; note: string };
  credentials?: { license?: string; insured?: string; bonded?: boolean };
  stats?: {
    rating?: number;
    reviewCount?: number;
    reviewSource?: string;
    jobsCompleted?: string;
    technicians?: number;
  };
  guarantees?: { title: string; body: string }[];
  affiliations?: string[];
  financing?: { enabled: boolean; headline: string; body: string };
  membership?: {
    enabled: boolean;
    name: string;
    price: string;
    perks: string[];
  };
  booking: { url?: string };
  social?: {
    facebook?: string;
    instagram?: string;
    google?: string;
    yelp?: string;
    nextdoor?: string;
  };
  pages: Record<
    | "services"
    | "serviceAreas"
    | "about"
    | "reviews"
    | "specials"
    | "faq"
    | "contact",
    boolean
  >;
  features: Record<"mobileCallBar" | "textUs" | "quoteForm", boolean>;
  formAction?: string;
};

export const site: SiteConfig = {
  name: "Fairwater Plumbing",
  legalName: "Fairwater Plumbing Co.",
  tagline: "Family-run plumbers serving Columbus since 1987",
  description:
    "Licensed Columbus plumbers for leaks, drains, water heaters and repipes. Upfront pricing, same-day service and 24/7 emergency calls.",
  founded: 1987,
  logo: { text: "Fairwater", mark: "FW" },

  /** daisyUI theme defined in src/styles/global.css */
  theme: "livery",

  /**
   * Light/dark mode. `default: 'system'` follows the visitor's OS setting.
   * `toggle` shows a light/dark button in the header; the choice is remembered.
   */
  colorMode: {
    default: "system",
    toggle: true,
  },

  contact: {
    phone: "(614) 555-0142",
    phoneHref: "tel:+16145550142",
    sms: "sms:+16145550142",
    email: "service@fairwaterplumbing.example",
    whatsapp: "", // e.g. 'https://wa.me/16145550142'
    address: {
      street: "2180 Harmon Ave",
      city: "Columbus",
      region: "OH",
      postalCode: "43223",
      country: "US",
    },
    mapEmbed: "https://www.google.com/maps?q=Columbus,+OH&output=embed", // replace with the client's embed URL
  },

  hours: [
    { days: "Mon–Fri", time: "7am–7pm" },
    { days: "Sat", time: "8am–4pm" },
    { days: "Sun", time: "Emergency calls only" },
  ],
  emergency: {
    enabled: true,
    label: "24/7 emergency service",
    note: "A licensed plumber answers the phone, day or night.",
  },

  credentials: {
    license: "OH Lic. #PL.48213",
    insured: "Fully insured, $2M liability",
    bonded: true,
  },

  stats: {
    rating: 4.9,
    reviewCount: 1840,
    reviewSource: "Google",
    jobsCompleted: "62,000+",
    technicians: 34,
  },

  guarantees: [
    {
      title: "Price before we start",
      body: "You approve a written, flat-rate price before any work begins. No hourly meter.",
    },
    {
      title: "2-year workmanship warranty",
      body: "If our repair fails within two years, we come back and fix it free.",
    },
    {
      title: "On-time or $50 off",
      body: "We give you a two-hour window and call when we’re on the way.",
    },
    {
      title: "Clean-home promise",
      body: "Shoe covers, drop cloths, and we haul away the old parts.",
    },
  ],

  affiliations: [
    "BBB A+",
    "Angi Super Service",
    "PHCC Member",
    "Google Guaranteed",
  ],

  financing: {
    enabled: true,
    headline: "Financing from 0% APR",
    body: "Spread the cost of a water heater, repipe or sewer line over 12–60 months. Approval in minutes, no impact on your credit score to check.",
  },

  membership: {
    enabled: true,
    name: "Fairwater Care Club",
    price: "$14.95/mo",
    perks: [
      "Annual whole-home plumbing inspection",
      "Water heater flush every year",
      "15% off all repairs",
      "Priority scheduling, no overtime fees",
      "Waived service call fee",
    ],
  },

  booking: {
    /** Set to an external scheduler URL (ServiceTitan, Housecall Pro, Jobber…) to show "Book online" buttons. */
    url: "",
  },

  social: {
    facebook: "https://facebook.com/",
    instagram: "",
    google: "https://g.page/",
    yelp: "",
    nextdoor: "",
  },

  /** Switch whole pages on or off. Nav links and internal CTAs follow these. */
  pages: {
    services: true,
    serviceAreas: true,
    about: true,
    reviews: true,
    specials: true,
    faq: true,
    contact: true,
  },

  /** Switch smaller features on or off. */
  features: {
    mobileCallBar: true,
    textUs: true,
    quoteForm: true,
  },

  /** Form endpoint (Formspree, Netlify Forms, Basin…). Empty = mailto fallback. */
  formAction: "",
};

export const yearsInBusiness = site.founded
  ? new Date().getFullYear() - site.founded
  : undefined;

/** Postal address as display lines, skipping missing parts: ['2180 Harmon Ave', 'Columbus, OH 43223']. */
const addr = site.contact.address ?? {};
export const addressLines = [
  addr.street,
  [addr.city, [addr.region, addr.postalCode].filter(Boolean).join(" ")]
    .filter(Boolean)
    .join(", "),
].filter(Boolean) as string[];

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  site.pages.services && { label: "Services", href: "/services" },
  site.pages.specials && { label: "Specials", href: "/specials" },
  site.pages.serviceAreas && { label: "Service areas", href: "/service-areas" },
  site.pages.reviews && { label: "Reviews", href: "/reviews" },
  site.pages.about && { label: "About", href: "/about" },
  site.pages.faq && { label: "FAQ", href: "/faq" },
  site.pages.contact && { label: "Contact", href: "/contact" },
].filter(Boolean) as NavItem[];
