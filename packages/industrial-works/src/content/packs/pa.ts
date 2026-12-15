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
        // TODO: translate
        capabilities: "Capabilities",
        // TODO: translate
        products: "Parts",
        // TODO: translate
        quality: "Quality",
        customers: "ਗਾਹਕ",
        // TODO: translate
        works: "Projects",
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
    callPhone: "{phone} ’ਤੇ ਕਾਲ ਕਰੋ",
    // TODO: translate
    drawingNumber: "Drawing {number}",
    switchToDark: "ਗੂੜ੍ਹੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    switchToLight: "ਹਲਕੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    photoPlaceholder: "ਫੋਟੋ:",
    stars: "5 ਵਿੱਚੋਂ {score} ਤਾਰੇ",
    hero: {
      // TODO: translate
      title: "Parts made to your drawing.",
      // TODO: translate
      intro: city
        ? `${name} machines and fabricates parts to print in ${city}, from the first article to the production run. Send the drawing and the quantity, and we quote.`
        : `${name} machines and fabricates parts to print, from the first article to the production run. Send the drawing and the quantity, and we quote.`,
      spec: {
        founded: "ਸਥਾਪਨਾ",
        // TODO: translate
        location: "Plant",
        // TODO: translate
        certified: "Certified",
        // TODO: translate
        hours: "Open",
      },
    },
    products: {
      // TODO: translate
      title: "Parts we make",
      // TODO: translate
      intro:
        "Examples from each part family. Yours will be made to your own drawing.",
      // TODO: translate
      seeAll: "All parts",
      // TODO: translate
      count: "{count} example parts",
      // TODO: translate
      countOne: "1 example part",
      featured: {
        // TODO: translate
        title: "Recent parts",
        // TODO: translate
        intro: "A few of the parts that run on our floor every month.",
      },
      detail: {
        // TODO: translate
        sku: "Part number",
        // TODO: translate
        highlights: "What it takes",
        specs: "ਵੇਰਵੇ",
        minimumOrder: "ਘੱਟੋ-ਘੱਟ ਆਰਡਰ",
        leadTime: "ਤਿਆਰੀ ਦਾ ਸਮਾਂ",
        downloads: "ਡਾਊਨਲੋਡ",
        // TODO: translate
        related: "Related parts",
        // TODO: translate
        enquire: "Request a quote for this part",
        showImage: "ਫੋਟੋ {number} ਦਿਖਾਓ",
      },
    },
    capabilities: {
      // TODO: translate
      title: "What we can make",
      // TODO: translate
      intro:
        "The processes, materials and tolerances we work to, under one roof.",
      // TODO: translate
      seeAll: "All capabilities",
      // TODO: translate
      processes: "Processes",
      // TODO: translate
      materials: "Materials",
      // TODO: translate
      tolerance: "Tolerance",
      // TODO: translate
      capacity: "Capacity",
    },
    quality: {
      // TODO: translate
      title: "Quality",
      // TODO: translate
      intro:
        "The certificates we hold and how every part is checked before it ships.",
      // TODO: translate
      certificates: "Certificates",
      // TODO: translate
      number: "Certificate no.",
      // TODO: translate
      issuer: "Issued by",
      // TODO: translate
      validUntil: "Valid until",
      // TODO: translate
      document: "{name} certificate (PDF)",
      // TODO: translate
      inspection: "How we inspect",
      // TODO: translate
      seeAll: "Our quality system",
    },
    customers: {
      // TODO: translate
      title: "Who we make parts for",
      intro: "",
      seeAll: "ਸਾਰੇ ਗਾਹਕ",
      otherGroup: "ਅਤੇ ਹੋਰ",
    },
    works: {
      // TODO: translate
      title: "Projects",
      intro:
        "ਕੁਝ ਤਾਜ਼ਾ ਕੰਮ: ਗਾਹਕ ਨੂੰ ਕੀ ਚਾਹੀਦਾ ਸੀ, ਅਸੀਂ ਕੀ ਬਣਾਇਆ, ਅਤੇ ਨਤੀਜਾ ਕਿਵੇਂ ਰਿਹਾ।",
      // TODO: translate
      seeAll: "All projects",
      // TODO: translate
      readStory: "Read the project",
      // TODO: translate
      productTitle: "Projects with this part",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    stats: {
      title: "ਅੰਕੜਿਆਂ ਵਿੱਚ",
    },
    strengths: {
      // TODO: translate
      title: "Why buyers choose us",
      intro: "",
    },
    equipment: {
      // TODO: translate
      title: "Machines on the floor",
      intro: "",
    },
    process: {
      // TODO: translate
      title: "From drawing to delivery",
      intro: "",
    },
    testimonials: {
      title: "ਸਾਡੇ ਗਾਹਕਾਂ ਵੱਲੋਂ",
    },
    credentials: {
      // TODO: translate
      title: "Why buyers trust us",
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
      whatsappMessage: `Hi ${name}, I’d like a quote on a part.`,
    },
    cta: {
      rfq: {
        // TODO: translate
        title: "Send us the drawing.",
        // TODO: translate
        intro:
          "A drawing or a model, the material and the quantity are enough. An engineer reads every request and quotes within two business days.",
      },
      twoView: {
        // TODO: translate
        title: "Start a project",
        // TODO: translate
        quoteTitle: "Request a quote",
        // TODO: translate
        quoteBody:
          "Send a link to your drawings, the material and the quantity. We quote within two business days.",
        // TODO: translate
        callTitle: "Talk to an engineer",
        // TODO: translate
        callBody:
          "For a question about a design, a tolerance or a rush order, call us.",
      },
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
        "The drawing, the material and the quantity are enough to start. An engineer reads every request and replies within two business days.",
    },
    contact: {
      // TODO: translate
      addressTitle: "Plant",
      phoneTitle: "ਫ਼ੋਨ",
      faxTitle: "ਫ਼ੈਕਸ",
      emailTitle: "ਈਮੇਲ",
      hoursTitle: "ਸਮਾਂ",
      mapTitle: `${name} ਤੱਕ ਦਾ ਨਕਸ਼ਾ`,
    },
    footer: {
      // TODO: translate
      drawnBy: "Drawn by",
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
      product: "Part",
      quantity: "ਮਾਤਰਾ",
      // TODO: translate
      material: "Material",
      // TODO: translate
      drawingsUrl: "Link to your drawings",
      // TODO: translate
      drawingsHint:
        "A shared folder or a file transfer link to your drawings or models (PDF, STEP, DXF).",
      // TODO: translate
      message: "Tell us about the part",
      // TODO: translate
      submit: "Send request",
      // TODO: translate
      reply:
        "We reply within two business days. Your details and drawings are only used to quote.",
      notification: {
        // TODO: translate
        subject: `New quote request from the ${name} website`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
