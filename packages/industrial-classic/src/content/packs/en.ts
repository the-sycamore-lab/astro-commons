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
        customers: "Partners",
        blog: "News",
        about: "About us",
        faq: "FAQ",
        contact: "Contact us",
        enquiry: "Get a quote",
        home: "Home",
      },
      allProducts: "All products",
      hotItems: "Hot items",
      main: "Main",
      footer: "Footer",
      breadcrumb: "Breadcrumb",
      language: "Language",
    },
    skipToContent: "Skip to content",
    menu: "Menu",
    logoHome: `${name} home`,
    enquire: "Get a quote",
    hotline: "Customer service hotline",
    callPhone: "Call {phone}",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    photoPlaceholder: "Photo:",
    hero: {
      title: "Quality printing,",
      highlight: city ? `made in ${city}` : "made in our own factory",
      intro: `${name} prints to order in its own factory. Tell us the size, the quantity and the colors, and we’ll quote, proof, print and deliver.`,
      browse: "Browse products",
    },
    products: {
      title: "What we make",
      intro: "Every product line under one roof.",
      seeAll: "View all products",
      count: "{count} products",
      countOne: "1 product",
      featured: {
        title: "Hot items",
        intro: "Our most requested products.",
        seeAll: "All products",
      },
      category: {
        highlights: "What we offer",
        products: "Products",
        others: "Other categories",
      },
      detail: {
        sku: "Model",
        highlights: "Highlights",
        specs: "Specifications",
        minimumOrder: "Minimum order",
        leadTime: "Production time",
        downloads: "Downloads",
        related: "More in this category",
        showImage: "Photo {number} of {total}",
        openFull: "Open the full-size photo",
      },
      quote: {
        title: "Request a quotation",
        body: "For details, call or email us. Include the following so we can quote quickly:",
        include: ["Product size", "Quantity", "Printing colors", "Finishing"],
        or: "Or send your details with the quote form.",
        action: "Add to quote request",
      },
    },
    customers: {
      title: "Our partners",
      intro:
        "Some of the brands and organizations we work with, from international names to local favorites.",
      seeAll: "See all partners",
      otherGroup: "And also",
    },
    blog: {
      title: "News from the factory",
      intro: "Updates and practical notes from our shop floor.",
      seeAll: "All news",
      readMore: "Read the article",
      by: "By {author}",
      more: "More news",
    },
    stats: {
      title: "Key facts",
    },
    strengths: {
      title: `Why ${name}`,
      intro:
        "Pre-press and printing from our own factory: fast production, high quality and a good price.",
    },
    equipment: {
      title: "Fully equipped, quality controlled",
      intro: "The presses and machines every job runs on.",
    },
    commitment: {
      title: "Our commitment",
    },
    contactLinks: {
      title: "Or reach us directly",
      call: "Call",
      text: "Text",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Email",
      whatsappMessage: `Hi ${name}, I’d like to ask about a quotation.`,
    },
    cta: {
      hotline: {
        title: "Customer service hotline",
        titleWithoutPhone: "Tell us about your job",
        introWithoutPhone:
          "Send us the size, the quantity and the colors, and we’ll reply with a quotation.",
        action: "Contact us",
      },
      band: {
        title: "Ready to print?",
        intro:
          "Tell us the size, the quantity and the colors, and we’ll reply with a quotation.",
      },
    },
    faq: {
      title: "Frequently asked questions",
      intro:
        "Quick answers about ordering. For anything else, call our hotline.",
      all: "All questions",
    },
    enquiry: {
      detailsTitle: "Your details",
      jobTitle: "Job details",
      asideTitle: "Prefer to talk?",
      asideBody:
        "Call our customer service hotline, or email your artwork and requirements directly.",
    },
    contact: {
      addressTitle: "Address",
      phoneTitle: "Tel.",
      faxTitle: "Fax",
      emailTitle: "Email",
      quoteEmailTitle: "Quotations",
      hoursTitle: "Opening hours",
      mapTitle: `Map to ${name}`,
      openMap: "Open in Google Maps",
      formTitle: "Send us a message",
    },
    footer: {
      products: "Products",
      company: "Company",
      contact: "Contact",
      social: "Follow us",
      privacy: "Privacy",
      rights: "All rights reserved.",
    },
    form: {
      name: "Contact person",
      company: "Company",
      email: "Email",
      phone: "Tel.",
      product: "Product",
      material: "Material",
      colors: "Colors",
      size: "Size",
      quantity: "Quantity",
      message: "Message",
      submit: "Send",
      reply:
        "We reply within one working day. Your details are only used to answer you.",
      notification: {
        subject: `New quote request from the ${name} website`,
        from: `${name} website`,
      },
    },
  };
}
