import { getCompanyFacts } from "./company-facts";
import { enGroupText } from "./en-group";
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
        industries: "Industries",
        products: "Products",
        locations: "Locations",
        distributors: "Distributors",
        downloads: "Downloads",
        quality: "Quality",
        customers: "Customers",
        works: "Case studies",
        blog: "Notes",
        about: "About",
        faq: "Questions",
        contact: "Contact",
        enquiry: "Request a quote",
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
    enquire: "Request a quote",
    findDistributor: "Find a distributor",
    contactSales: "Contact sales",
    callPhone: "Call {phone}",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    photoPlaceholder: "Photo:",
    stars: "{score} out of 5 stars",
    hero: {
      title: "Made in our own plants, shipped to the industries that build.",
      intro: city
        ? `${name} is run from ${city} and makes every part in plants it owns. Find what we supply to your industry, and talk to the sales office for your region.`
        : `${name} makes every part in plants it owns. Find what we supply to your industry, and talk to the sales office for your region.`,
      industries: "Industries we serve",
      browse: "View products",
      markets: "Markets served",
    },
    products: {
      title: "Product lines",
      intro:
        "Every line we make, with its part numbers, specifications and datasheets.",
      seeAll: "All products",
      count: "{count} products",
      countOne: "1 product",
      schedule: {
        category: "Product line",
        summary: "Summary",
        count: "Products",
        partNumbers: "Part numbers",
      },
      featured: {
        title: "Most specified",
        intro: "The parts our customers order most, across every line.",
      },
      detail: {
        sku: "Part No.",
        highlights: "Features",
        specs: "Specifications",
        minimumOrder: "Minimum order",
        leadTime: "Lead time",
        downloads: "Datasheets and downloads",
        related: "Related products",
        industries: "Used in",
        enquire: "Request a quote for this product",
        showImage: "Show photo {number}",
      },
    },
    customers: {
      title: "Customers include",
      intro: "",
      seeAll: "All customers",
      otherGroup: "And also",
    },
    works: {
      title: "Case studies",
      intro:
        "Where our parts went to work: what the site needed, what we supplied, and how it has held up.",
      seeAll: "All case studies",
      readStory: "Read the case study",
      productTitle: "Where this product is at work",
      play: "Play video",
    },
    blog: {
      title: "Notes from the plants",
      intro:
        "What our engineers and sales offices have learned on the line and at the test bench, written down for the people who specify and buy our parts.",
      seeAll: "All notes",
      readMore: "Read the note",
      by: "By {author}",
      more: "More notes",
    },
    stats: {
      title: "In figures",
    },
    strengths: {
      title: "Why buyers choose us",
      intro: "",
    },
    testimonials: {
      title: "From our customers",
    },
    credentials: {
      title: "Approvals and memberships",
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
      whatsappMessage: `Hi ${name}, I’d like to talk to sales about a product.`,
    },
    ...enGroupText(),
    distributors: {
      title: "Find a distributor",
      intro:
        "Our parts are also stocked by distributors. Buy from the one that covers your area, or ask us for a quote.",
      seeAll: "All distributors",
      area: "Covers",
      phone: "Phone",
      email: "Email",
      website: "Website",
    },
    downloads: {
      title: "Downloads",
      intro:
        "Datasheets for every product that has one, and our catalogues and reports, as PDFs.",
      general: "Catalogues and reports",
      products: "Datasheets by product",
      seeAll: "All downloads",
    },
    quality: {
      title: "Quality",
      intro:
        "The certificates we hold, with their numbers so you can check them, and how every batch is tested before it ships.",
      certificates: "Certificates",
      number: "No.",
      issuer: "Issued by",
      validUntil: "Valid until",
      document: "{name} (PDF)",
      inspection: "How we test",
      seeAll: "Our quality system",
    },
    faq: {
      title: "Common questions",
      all: "All questions",
    },
    enquiry: {
      title: "Request a quote",
      intro:
        "The part number, the annual volume and the delivery country are enough to start. The sales office for that country replies within two business days.",
    },
    contact: {
      addressTitle: "Head office",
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
      product: "Product or part number",
      quantity: "Annual volume",
      country: "Delivery country",
      message: "Tell us about the programme",
      submit: "Send request",
      reply:
        "We reply within two business days. Your details are only used to answer you.",
      notification: {
        subject: `New quote request from the ${name} website`,
        from: `${name} website`,
      },
    },
  };
}
