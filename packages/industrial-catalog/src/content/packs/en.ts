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
        distributors: "Distributors",
        downloads: "Downloads",
        quality: "Quality",
        customers: "Customers",
        works: "Case studies",
        blog: "News",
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
    callPhone: "Call {phone}",
    folio: "p. {number}",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    photoPlaceholder: "Photo:",
    stars: "{score} out of 5 stars",
    hero: {
      title: "The full range, by part number.",
      intro: city
        ? `${name} designs and makes its own product lines in ${city}. Look up the part, download its datasheet, and buy from a distributor near you or straight from the factory.`
        : `${name} designs and makes its own product lines. Look up the part, download its datasheet, and buy from a distributor near you or straight from the factory.`,
      browse: "Browse the range",
      contents: "In this catalogue",
      edition: "Catalogue {year}",
    },
    products: {
      title: "The range",
      intro:
        "Every product line we make, by section. Each part has its number, its specifications and its datasheet.",
      seeAll: "The full range",
      count: "{count} parts",
      countOne: "1 part",
      index: "Catalogue sections",
      section: "Section",
      featured: {
        title: "Most specified",
        intro:
          "The parts distributors keep on the shelf and engineers ask for by number.",
      },
      detail: {
        sku: "Part No.",
        highlights: "Features",
        specs: "Specifications",
        minimumOrder: "Minimum order",
        leadTime: "Lead time",
        downloads: "Datasheets and downloads",
        related: "Related parts",
        enquire: "Request a quote for this part",
        showImage: "Show photo {number}",
      },
    },
    customers: {
      title: "Specified by",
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
      productTitle: "Where this part is installed",
      play: "Play video",
    },
    blog: {
      title: "Notes from the plant",
      intro: "News and technical notes from the people who make the parts.",
      seeAll: "All notes",
      readMore: "Read the note",
      by: "By {author}",
      more: "More notes from the plant",
    },
    stats: {
      title: "In numbers",
    },
    strengths: {
      title: "Why buy from the maker",
      intro: "",
    },
    testimonials: {
      title: "From our customers",
    },
    credentials: {
      title: "Approvals and credentials",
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
      whatsappMessage: `Hi ${name}, I’d like to ask about a part.`,
    },
    cta: {
      distributor: {
        title: "Buy it near you.",
        intro:
          "Our distributors keep the range in stock. Find the one that covers your area, or ask the factory for a quote.",
        titleWithoutDistributors: "Ask the factory.",
        introWithoutDistributors:
          "Send the part number and the quantity, and we’ll quote within one business day.",
      },
      twoWays: {
        title: "Two ways to buy",
        distributorTitle: "Through a distributor",
        distributorBody:
          "Stock parts, local delivery and the account terms you already have.",
        factoryTitle: "From the factory",
        factoryBody:
          "Project quantities, special builds and anything not on the shelf, quoted by us.",
      },
    },
    distributors: {
      title: "Find a distributor",
      intro:
        "Our parts are stocked by distributors across the region. Buy from the one that covers your area, or ask us for a quote.",
      seeAll: "All distributors",
      area: "Covers",
      phone: "Phone",
      email: "Email",
      website: "Website",
    },
    downloads: {
      title: "Downloads",
      intro:
        "Datasheets for every part that has one, and our catalogues and guides, as PDFs.",
      general: "Catalogues and guides",
      products: "Datasheets by part",
      seeAll: "All downloads",
    },
    quality: {
      title: "Quality",
      intro:
        "The certificates we hold, with their numbers so you can check them, and how every part is tested before it ships.",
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
        "The part number and the quantity are enough to start. An engineer reads every request and replies within one business day.",
    },
    contact: {
      addressTitle: "Factory",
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
      product: "Part number or product",
      quantity: "Quantity",
      message: "Tell us about the application",
      submit: "Send request",
      reply:
        "We reply within one business day. Your details are only used to answer you.",
      notification: {
        subject: `New quote request from the ${name} website`,
        from: `${name} website`,
      },
    },
  };
}
