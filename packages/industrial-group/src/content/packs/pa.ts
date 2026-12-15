import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";
import { paGroupText } from "./pa-group";

/**
 * Punjabi wording in Gurmukhi, for the company in the given locale, addressing
 * the visitor as ਤੁਸੀਂ. Written in the manufacturer's voice ("we", ਅਸੀਂ).
 */
export async function pa(locale: string): Promise<LocalePack> {
  const { name, city } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        // TODO: translate
        industries: "Industries",
        products: "ਉਤਪਾਦ",
        // TODO: translate
        locations: "Locations",
        // TODO: translate
        distributors: "Distributors",
        // TODO: translate
        downloads: "Downloads",
        // TODO: translate
        quality: "Quality",
        customers: "ਗਾਹਕ",
        // TODO: translate
        works: "Case studies",
        about: "ਸਾਡੇ ਬਾਰੇ",
        faq: "ਸਵਾਲ",
        contact: "ਸੰਪਰਕ",
        // TODO: translate
        enquiry: "Request a quote",
        home: "ਮੁੱਖ ਪੰਨਾ",
      },
      main: "ਮੁੱਖ",
      footer: "ਪੰਨੇ ਦਾ ਹੇਠਲਾ ਹਿੱਸਾ",
      breadcrumb: "ਨੈਵੀਗੇਸ਼ਨ ਮਾਰਗ",
      language: "ਭਾਸ਼ਾ",
    },
    skipToContent: "ਸਮੱਗਰੀ ’ਤੇ ਜਾਓ",
    menu: "ਮੀਨੂ",
    logoHome: `${name} ਮੁੱਖ ਪੰਨਾ`,
    // TODO: translate
    enquire: "Request a quote",
    // TODO: translate
    findDistributor: "Find a distributor",
    // TODO: translate
    contactSales: "Contact sales",
    callPhone: "{phone} ’ਤੇ ਕਾਲ ਕਰੋ",
    switchToDark: "ਗੂੜ੍ਹੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    switchToLight: "ਹਲਕੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    photoPlaceholder: "ਫੋਟੋ:",
    stars: "5 ਵਿੱਚੋਂ {score} ਤਾਰੇ",
    hero: {
      // TODO: translate
      title: "Made in our own plants, shipped to the industries that build.",
      // TODO: translate
      intro: city
        ? `${name} is run from ${city} and makes every part in plants it owns. Find what we supply to your industry, and talk to the sales office for your region.`
        : `${name} makes every part in plants it owns. Find what we supply to your industry, and talk to the sales office for your region.`,
      // TODO: translate
      industries: "Industries we serve",
      // TODO: translate
      browse: "View products",
      // TODO: translate
      markets: "Markets served",
    },
    products: {
      // TODO: translate
      title: "Product lines",
      // TODO: translate
      intro:
        "Every line we make, with its part numbers, specifications and datasheets.",
      // TODO: translate
      seeAll: "All products",
      // TODO: translate
      count: "{count} products",
      // TODO: translate
      countOne: "1 product",
      schedule: {
        // TODO: translate
        category: "Product line",
        // TODO: translate
        summary: "Summary",
        // TODO: translate
        count: "Products",
        // TODO: translate
        partNumbers: "Part numbers",
      },
      featured: {
        // TODO: translate
        title: "Most specified",
        // TODO: translate
        intro: "The parts our customers order most, across every line.",
      },
      detail: {
        // TODO: translate
        sku: "Part No.",
        // TODO: translate
        highlights: "Features",
        specs: "ਵੇਰਵੇ",
        minimumOrder: "ਘੱਟੋ-ਘੱਟ ਆਰਡਰ",
        leadTime: "ਤਿਆਰੀ ਦਾ ਸਮਾਂ",
        // TODO: translate
        downloads: "Datasheets and downloads",
        // TODO: translate
        related: "Related products",
        // TODO: translate
        industries: "Used in",
        // TODO: translate
        enquire: "Request a quote for this product",
        showImage: "ਫੋਟੋ {number} ਦਿਖਾਓ",
      },
    },
    customers: {
      // TODO: translate
      title: "Customers include",
      intro: "",
      seeAll: "ਸਾਰੇ ਗਾਹਕ",
      otherGroup: "ਅਤੇ ਹੋਰ",
    },
    works: {
      // TODO: translate
      title: "Case studies",
      // TODO: translate
      intro:
        "Where our parts went to work: what the site needed, what we supplied, and how it has held up.",
      // TODO: translate
      seeAll: "All case studies",
      // TODO: translate
      readStory: "Read the case study",
      // TODO: translate
      productTitle: "Where this product is at work",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    stats: {
      // TODO: translate
      title: "In figures",
    },
    strengths: {
      // TODO: translate
      title: "Why buyers choose us",
      intro: "",
    },
    testimonials: {
      title: "ਸਾਡੇ ਗਾਹਕਾਂ ਵੱਲੋਂ",
    },
    credentials: {
      // TODO: translate
      title: "Approvals and memberships",
      reviewCount: "{count} ਸਮੀਖਿਆਵਾਂ",
      platformLink: "{platform} ’ਤੇ ਸਮੀਖਿਆਵਾਂ",
      experience: "ਤਜਰਬਾ",
      years: "{years} ਸਾਲਾਂ ਤੋਂ ਕਾਰੋਬਾਰ ਵਿੱਚ",
      certifications: "ਪ੍ਰਮਾਣੀਕਰਨ",
      affiliations: "ਮੈਂਬਰ",
      insurance: "ਬੀਮਾ",
      bonded: "ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਨਾਲ ਸੁਰੱਖਿਅਤ",
      license: "ਲਾਇਸੰਸ",
      exportMarkets: "ਇੱਥੇ ਭੇਜਦੇ ਹਾਂ",
      guarantees: "ਸਾਡੇ ਵਾਅਦੇ",
    },
    contactLinks: {
      title: "ਜਾਂ ਸਿੱਧਾ ਸੰਪਰਕ ਕਰੋ",
      call: "ਕਾਲ",
      text: "ਟੈਕਸਟ",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "ਈਮੇਲ",
      // TODO: translate
      whatsappMessage: `Hi ${name}, I’d like to talk to sales about a product.`,
    },
    ...paGroupText(),
    distributors: {
      // TODO: translate
      title: "Find a distributor",
      // TODO: translate
      intro:
        "Our parts are also stocked by distributors. Buy from the one that covers your area, or ask us for a quote.",
      // TODO: translate
      seeAll: "All distributors",
      // TODO: translate
      area: "Covers",
      // TODO: translate
      phone: "Phone",
      // TODO: translate
      email: "Email",
      // TODO: translate
      website: "Website",
    },
    downloads: {
      // TODO: translate
      title: "Downloads",
      // TODO: translate
      intro:
        "Datasheets for every product that has one, and our catalogues and reports, as PDFs.",
      // TODO: translate
      general: "Catalogues and reports",
      // TODO: translate
      products: "Datasheets by product",
      // TODO: translate
      seeAll: "All downloads",
    },
    quality: {
      // TODO: translate
      title: "Quality",
      // TODO: translate
      intro:
        "The certificates we hold, with their numbers so you can check them, and how every batch is tested before it ships.",
      // TODO: translate
      certificates: "Certificates",
      // TODO: translate
      number: "No.",
      // TODO: translate
      issuer: "Issued by",
      // TODO: translate
      validUntil: "Valid until",
      // TODO: translate
      document: "{name} (PDF)",
      // TODO: translate
      inspection: "How we test",
      // TODO: translate
      seeAll: "Our quality system",
    },
    faq: {
      title: "ਆਮ ਸਵਾਲ",
      all: "ਸਾਰੇ ਸਵਾਲ",
    },
    enquiry: {
      // TODO: translate
      title: "Request a quote",
      // TODO: translate
      intro:
        "The part number, the annual volume and the delivery country are enough to start. The sales office for that country replies within two business days.",
    },
    contact: {
      // TODO: translate
      addressTitle: "Head office",
      phoneTitle: "ਫ਼ੋਨ",
      faxTitle: "ਫ਼ੈਕਸ",
      emailTitle: "ਈਮੇਲ",
      hoursTitle: "ਸਮਾਂ",
      mapTitle: `${name} ਤੱਕ ਦਾ ਨਕਸ਼ਾ`,
    },
    footer: {
      company: "ਕੰਪਨੀ",
      pages: "ਪੰਨੇ",
      social: "ਹੋਰ ਥਾਵਾਂ ’ਤੇ",
      privacy: "ਗੋਪਨੀਯਤਾ",
    },
    form: {
      name: "ਤੁਹਾਡਾ ਨਾਂ",
      company: "ਕੰਪਨੀ",
      email: "ਈਮੇਲ",
      phone: "ਫ਼ੋਨ",
      // TODO: translate
      product: "Product or part number",
      // TODO: translate
      quantity: "Annual volume",
      // TODO: translate
      country: "Delivery country",
      // TODO: translate
      message: "Tell us about the programme",
      // TODO: translate
      submit: "Send request",
      // TODO: translate
      reply:
        "We reply within two business days. Your details are only used to answer you.",
      notification: {
        // TODO: translate
        subject: `New quote request from the ${name} website`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
