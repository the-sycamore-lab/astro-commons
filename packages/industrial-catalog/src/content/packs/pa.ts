import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Punjabi wording in Gurmukhi, for the company in the given locale, addressing
 * the visitor as ਤੁਸੀਂ. Written in the manufacturer's voice ("we", ਅਸੀਂ).
 */
export async function pa(locale: string): Promise<LocalePack> {
  const { name, city } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        products: "ਉਤਪਾਦ",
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
    callPhone: "{phone} ’ਤੇ ਕਾਲ ਕਰੋ",
    // TODO: translate
    folio: "p. {number}",
    switchToDark: "ਗੂੜ੍ਹੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    switchToLight: "ਹਲਕੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    photoPlaceholder: "ਫੋਟੋ:",
    stars: "5 ਵਿੱਚੋਂ {score} ਤਾਰੇ",
    hero: {
      // TODO: translate
      title: "The full range, by part number.",
      // TODO: translate
      intro: city
        ? `${name} designs and makes its own product lines in ${city}. Look up the part, download its datasheet, and buy from a distributor near you or straight from the factory.`
        : `${name} designs and makes its own product lines. Look up the part, download its datasheet, and buy from a distributor near you or straight from the factory.`,
      // TODO: translate
      browse: "Browse the range",
      // TODO: translate
      contents: "In this catalogue",
      // TODO: translate
      edition: "Catalogue {year}",
    },
    products: {
      // TODO: translate
      title: "The range",
      // TODO: translate
      intro:
        "Every product line we make, by section. Each part has its number, its specifications and its datasheet.",
      // TODO: translate
      seeAll: "The full range",
      // TODO: translate
      count: "{count} parts",
      // TODO: translate
      countOne: "1 part",
      // TODO: translate
      index: "Catalogue sections",
      // TODO: translate
      section: "Section",
      featured: {
        // TODO: translate
        title: "Most specified",
        // TODO: translate
        intro:
          "The parts distributors keep on the shelf and engineers ask for by number.",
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
        related: "Related parts",
        // TODO: translate
        enquire: "Request a quote for this part",
        showImage: "ਫੋਟੋ {number} ਦਿਖਾਓ",
      },
    },
    customers: {
      // TODO: translate
      title: "Specified by",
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
      productTitle: "Where this part is installed",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    stats: {
      title: "ਅੰਕੜਿਆਂ ਵਿੱਚ",
    },
    strengths: {
      // TODO: translate
      title: "Why buy from the maker",
      intro: "",
    },
    testimonials: {
      title: "ਸਾਡੇ ਗਾਹਕਾਂ ਵੱਲੋਂ",
    },
    credentials: {
      // TODO: translate
      title: "Approvals and credentials",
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
      whatsappMessage: `Hi ${name}, I’d like to ask about a part.`,
    },
    cta: {
      distributor: {
        // TODO: translate
        title: "Buy it near you.",
        // TODO: translate
        intro:
          "Our distributors keep the range in stock. Find the one that covers your area, or ask the factory for a quote.",
        // TODO: translate
        titleWithoutDistributors: "Ask the factory.",
        // TODO: translate
        introWithoutDistributors:
          "Send the part number and the quantity, and we’ll quote within one business day.",
      },
      twoWays: {
        // TODO: translate
        title: "Two ways to buy",
        // TODO: translate
        distributorTitle: "Through a distributor",
        // TODO: translate
        distributorBody:
          "Stock parts, local delivery and the account terms you already have.",
        // TODO: translate
        factoryTitle: "From the factory",
        // TODO: translate
        factoryBody:
          "Project quantities, special builds and anything not on the shelf, quoted by us.",
      },
    },
    distributors: {
      // TODO: translate
      title: "Find a distributor",
      // TODO: translate
      intro:
        "Our parts are stocked by distributors across the region. Buy from the one that covers your area, or ask us for a quote.",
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
        "Datasheets for every part that has one, and our catalogues and guides, as PDFs.",
      // TODO: translate
      general: "Catalogues and guides",
      // TODO: translate
      products: "Datasheets by part",
      // TODO: translate
      seeAll: "All downloads",
    },
    quality: {
      // TODO: translate
      title: "Quality",
      // TODO: translate
      intro:
        "The certificates we hold, with their numbers so you can check them, and how every part is tested before it ships.",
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
        "The part number and the quantity are enough to start. An engineer reads every request and replies within one business day.",
    },
    contact: {
      // TODO: translate
      addressTitle: "Factory",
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
      product: "Part number or product",
      quantity: "ਮਾਤਰਾ",
      // TODO: translate
      message: "Tell us about the application",
      // TODO: translate
      submit: "Send request",
      reply:
        "ਅਸੀਂ ਇੱਕ ਕੰਮ ਵਾਲੇ ਦਿਨ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦੇ ਹਾਂ। ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਤੁਹਾਨੂੰ ਜਵਾਬ ਦੇਣ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।",
      notification: {
        // TODO: translate
        subject: `New quote request from the ${name} website`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
