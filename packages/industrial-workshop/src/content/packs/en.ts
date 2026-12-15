import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * English wording, for the company in the given locale: also the fallback for
 * languages the library doesn't ship. Written in the manufacturer's voice
 * ("we").
 */
export async function en(locale: string): Promise<LocalePack> {
  const { name, city } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        products: "Products",
        customers: "Customers",
        works: "Our work",
        about: "About",
        faq: "Questions",
        contact: "Contact",
        enquiry: "Enquiry",
        home: "Home",
      },
      main: "Main",
      footer: "Footer",
      breadcrumb: "Breadcrumb",
      language: "Language",
    },
    skipToContent: "Skip to content",
    menu: "Menu",
    logoHome: `${name} home`,
    enquire: "Send an enquiry",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    readMore: "Read more",
    photoPlaceholder: "Photo:",
    stars: "{score} out of 5 stars",
    hero: {
      title: "Made to order, made to last.",
      intro: city
        ? `${name} is a manufacturer in ${city}. We make products to your specification, in small runs or large, and ship them where you need them.`
        : `${name} is a manufacturer. We make products to your specification, in small runs or large, and ship them where you need them.`,
    },
    products: {
      title: "Our products",
      intro:
        "Everything we make, by category. Tell us what you need and in what quantity, and we’ll quote.",
      seeAll: "All products",
      categories: "Product categories",
      count: "{count} products",
      detail: {
        sku: "SKU",
        highlights: "Highlights",
        specs: "Specifications",
        minimumOrder: "Minimum order",
        leadTime: "Lead time",
        downloads: "Downloads",
        related: "Related products",
        enquire: "Enquire about this product",
      },
    },
    customers: {
      title: "Who we make for",
      intro: "",
      seeAll: "All customers",
    },
    works: {
      title: "Our work",
      intro:
        "A few recent jobs: what the customer needed, what we made, and how it turned out.",
      seeAll: "All jobs",
      readStory: "Read the story",
      productTitle: "Jobs made with this product",
      play: "Play video",
    },
    stats: {
      title: "In numbers",
    },
    strengths: {
      title: "Why customers choose us",
      intro: "",
    },
    equipment: {
      title: "What we make it with",
      intro: "",
    },
    process: {
      title: "How an order works",
      intro: "",
    },
    exportMarkets: {
      title: "We ship to",
    },
    samples: {
      action: "Ask for the sample pack",
    },
    testimonials: {
      title: "From our customers",
    },
    credentials: {
      title: "Why customers trust us",
      reviewCount: "{count} reviews",
      platformLink: "Reviews on {platform}",
      experience: "Experience",
      years: "{years} years in business",
      certifications: "Certifications",
      affiliations: "Member of",
      insurance: "Insurance",
      bonded: "Bonded",
      license: "License",
      guarantees: "Our promises",
    },
    contactLinks: {
      title: "Or reach us directly",
      call: "Call",
      text: "Text",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Email",
      whatsappMessage: `Hi ${name}, I’d like to ask about your products.`,
    },
    cta: {
      band: {
        title: "Need something made?",
        intro:
          "Tell us what you need and in what quantity. We’ll reply within one business day.",
      },
      split: {
        title: "Start an order",
        enquireTitle: "Write to us",
        enquireBody:
          "Send the product, the quantity and a few lines about what you need. We’ll reply within one business day.",
      },
    },
    faq: {
      title: "Common questions",
      all: "All questions",
    },
    contact: {
      formTitle: "Tell us what you need",
      formIntro:
        "The product and quantity are enough to start. We read every message ourselves and reply within one business day.",
      emailTitle: "Email",
      phoneTitle: "Phone",
      companyTitle: "Address",
      hoursTitle: "Hours",
    },
    footer: {
      statement: "Made to order, made to last.",
      company: "Company",
      pages: "Pages",
      social: "Elsewhere",
      privacy: "Privacy",
    },
    form: {
      name: "Your name",
      company: "Company",
      email: "Email",
      phone: "Phone",
      product: "Product",
      quantity: "Quantity",
      message: "Tell us what you need",
      submit: "Send enquiry",
      reply:
        "We reply within one business day. Your details are only used to answer you.",
      notification: {
        subject: `New enquiry from the ${name} website`,
        from: `${name} website`,
      },
    },
  };
}
