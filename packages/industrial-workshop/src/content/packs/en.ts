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
        blog: "Floor notes",
        about: "About",
        faq: "Questions",
        contact: "Contact",
        enquiry: "Get a quote",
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
    enquire: "Get a quote",
    hotline: "Hotline",
    callPhone: "Call {phone}",
    ticketNumber: "No. {number}",
    sectionNumber: "Sheet {number}",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    photoPlaceholder: "Photo:",
    stars: "{score} out of 5 stars",
    hero: {
      title: "Made to order on our own floor.",
      intro: city
        ? `${name} makes to order in ${city}. Send us the product and the quantity: we quote, make a sample, run the job and ship it.`
        : `${name} makes to order. Send us the product and the quantity: we quote, make a sample, run the job and ship it.`,
      ticket: {
        founded: "Established",
        location: "Workshop",
        hours: "Floor open",
      },
    },
    products: {
      title: "Our products",
      intro:
        "Everything we make, by category. Tell us what you need and in what quantity, and we’ll quote.",
      seeAll: "All products",
      count: "{count} products",
      countOne: "1 product",
      featured: {
        title: "Most ordered",
        intro: "The jobs that come back to the floor every week.",
      },
      detail: {
        sku: "SKU",
        highlights: "Highlights",
        specs: "Specifications",
        minimumOrder: "Minimum order",
        leadTime: "Lead time",
        downloads: "Downloads",
        related: "Related products",
        enquire: "Get a quote for this product",
        showImage: "Show photo {number}",
      },
    },
    customers: {
      title: "Who we make for",
      intro: "",
      seeAll: "All customers",
      otherGroup: "And also",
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
    blog: {
      title: "Notes from the floor",
      intro:
        "What we learn running jobs, written down: how to prepare an order, what to choose, and news from the shop.",
      seeAll: "All notes",
      readMore: "Read the note",
      by: "By {author}",
      more: "More notes from the floor",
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
      exportMarkets: "Ships to",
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
      hotline: {
        title: "Call the floor.",
        intro:
          "The person who answers runs the presses. Tell us what you need and we’ll tell you how and by when.",
        titleWithoutPhone: "Start a job.",
        introWithoutPhone:
          "Tell us the product and the quantity, and we’ll tell you how and by when.",
      },
      split: {
        title: "Start a job",
        writeTitle: "Write to us",
        writeBody:
          "Send the product, the quantity and a link to your artwork. We quote within one business day.",
        callTitle: "Call us",
        callBody: "For a rush job or a quick question, call the floor.",
      },
    },
    faq: {
      title: "Common questions",
      all: "All questions",
    },
    enquiry: {
      title: "Ask for a quote",
      intro:
        "The product and quantity are enough to start. We read every enquiry ourselves and reply within one business day.",
    },
    contact: {
      addressTitle: "Workshop",
      phoneTitle: "Phone",
      faxTitle: "Fax",
      emailTitle: "Email",
      hoursTitle: "Hours",
      mapTitle: `Map to ${name}`,
    },
    footer: {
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
