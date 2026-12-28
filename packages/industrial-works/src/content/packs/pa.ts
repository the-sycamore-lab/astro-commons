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
        capabilities: "ਸਮਰੱਥਾਵਾਂ",
        products: "ਪੁਰਜ਼ੇ",
        quality: "ਗੁਣਵੱਤਾ",
        customers: "ਗਾਹਕ",
        works: "ਪ੍ਰੋਜੈਕਟ",
        blog: "ਲੇਖ",
        about: "ਸਾਡੇ ਬਾਰੇ",
        faq: "ਸਵਾਲ",
        contact: "ਸੰਪਰਕ",
        enquiry: "ਕੀਮਤ ਮੰਗੋ",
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
    enquire: "ਕੀਮਤ ਮੰਗੋ",
    callPhone: "{phone} ’ਤੇ ਕਾਲ ਕਰੋ",
    drawingNumber: "ਡਰਾਇੰਗ {number}",
    switchToDark: "ਗੂੜ੍ਹੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    switchToLight: "ਹਲਕੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    photoPlaceholder: "ਫੋਟੋ:",
    stars: "5 ਵਿੱਚੋਂ {score} ਤਾਰੇ",
    hero: {
      title: "ਤੁਹਾਡੀ ਡਰਾਇੰਗ ਮੁਤਾਬਕ ਬਣੇ ਪੁਰਜ਼ੇ।",
      intro: city
        ? `${name} ${city} ਵਿੱਚ ਡਰਾਇੰਗ ਮੁਤਾਬਕ ਪੁਰਜ਼ਿਆਂ ਦੀ ਮਸ਼ੀਨਿੰਗ ਅਤੇ ਨਿਰਮਾਣ ਕਰਦੀ ਹੈ, ਪਹਿਲੇ ਪੁਰਜ਼ੇ ਤੋਂ ਲੈ ਕੇ ਪੂਰੇ ਉਤਪਾਦਨ ਤੱਕ। ਸਾਨੂੰ ਡਰਾਇੰਗ ਅਤੇ ਮਾਤਰਾ ਭੇਜੋ, ਅਸੀਂ ਕੀਮਤ ਦੱਸਾਂਗੇ।`
        : `${name} ਡਰਾਇੰਗ ਮੁਤਾਬਕ ਪੁਰਜ਼ਿਆਂ ਦੀ ਮਸ਼ੀਨਿੰਗ ਅਤੇ ਨਿਰਮਾਣ ਕਰਦੀ ਹੈ, ਪਹਿਲੇ ਪੁਰਜ਼ੇ ਤੋਂ ਲੈ ਕੇ ਪੂਰੇ ਉਤਪਾਦਨ ਤੱਕ। ਸਾਨੂੰ ਡਰਾਇੰਗ ਅਤੇ ਮਾਤਰਾ ਭੇਜੋ, ਅਸੀਂ ਕੀਮਤ ਦੱਸਾਂਗੇ।`,
      spec: {
        founded: "ਸਥਾਪਨਾ",
        location: "ਕਾਰਖ਼ਾਨਾ",
        certified: "ਪ੍ਰਮਾਣਿਤ",
        hours: "ਸਮਾਂ",
      },
    },
    products: {
      title: "ਅਸੀਂ ਬਣਾਉਂਦੇ ਪੁਰਜ਼ੇ",
      intro:
        "ਹਰ ਕਿਸਮ ਦੇ ਪੁਰਜ਼ਿਆਂ ਦੇ ਨਮੂਨੇ। ਤੁਹਾਡਾ ਪੁਰਜ਼ਾ ਤੁਹਾਡੀ ਆਪਣੀ ਡਰਾਇੰਗ ਮੁਤਾਬਕ ਬਣੇਗਾ।",
      seeAll: "ਸਾਰੇ ਪੁਰਜ਼ੇ",
      count: "{count} ਨਮੂਨੇ ਦੇ ਪੁਰਜ਼ੇ",
      countOne: "1 ਨਮੂਨੇ ਦਾ ਪੁਰਜ਼ਾ",
      featured: {
        title: "ਹਾਲੀਆ ਪੁਰਜ਼ੇ",
        intro: "ਹਰ ਮਹੀਨੇ ਸਾਡੇ ਕਾਰਖ਼ਾਨੇ ਵਿੱਚ ਬਣਨ ਵਾਲੇ ਕੁਝ ਪੁਰਜ਼ੇ।",
      },
      detail: {
        sku: "ਪੁਰਜ਼ਾ ਨੰਬਰ",
        highlights: "ਇਸ ਨੂੰ ਬਣਾਉਣ ਲਈ ਕੀ ਲੱਗਦਾ ਹੈ",
        specs: "ਵੇਰਵੇ",
        minimumOrder: "ਘੱਟੋ-ਘੱਟ ਆਰਡਰ",
        leadTime: "ਤਿਆਰੀ ਦਾ ਸਮਾਂ",
        downloads: "ਡਾਊਨਲੋਡ",
        related: "ਸੰਬੰਧਿਤ ਪੁਰਜ਼ੇ",
        enquire: "ਇਸ ਪੁਰਜ਼ੇ ਦੀ ਕੀਮਤ ਮੰਗੋ",
        showImage: "ਫੋਟੋ {number} ਦਿਖਾਓ",
      },
    },
    capabilities: {
      title: "ਅਸੀਂ ਕੀ ਬਣਾ ਸਕਦੇ ਹਾਂ",
      intro: "ਇੱਕੋ ਛੱਤ ਹੇਠ ਸਾਡੀਆਂ ਪ੍ਰਕਿਰਿਆਵਾਂ, ਸਮੱਗਰੀ ਅਤੇ ਟੌਲਰੈਂਸ।",
      seeAll: "ਸਾਰੀਆਂ ਸਮਰੱਥਾਵਾਂ",
      processes: "ਪ੍ਰਕਿਰਿਆਵਾਂ",
      materials: "ਸਮੱਗਰੀ",
      tolerance: "ਟੌਲਰੈਂਸ",
      capacity: "ਆਕਾਰ ਦੀ ਹੱਦ",
    },
    quality: {
      title: "ਗੁਣਵੱਤਾ",
      intro:
        "ਸਾਡੇ ਕੋਲ ਮੌਜੂਦ ਪ੍ਰਮਾਣ ਪੱਤਰ ਅਤੇ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਹਰ ਪੁਰਜ਼ੇ ਦੀ ਜਾਂਚ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ।",
      certificates: "ਪ੍ਰਮਾਣ ਪੱਤਰ",
      number: "ਪ੍ਰਮਾਣ ਪੱਤਰ ਨੰ.",
      issuer: "ਜਾਰੀ ਕਰਤਾ",
      validUntil: "ਇਸ ਤੱਕ ਜਾਇਜ਼",
      document: "{name} ਪ੍ਰਮਾਣ ਪੱਤਰ (PDF)",
      inspection: "ਅਸੀਂ ਜਾਂਚ ਕਿਵੇਂ ਕਰਦੇ ਹਾਂ",
      seeAll: "ਸਾਡੀ ਗੁਣਵੱਤਾ ਪ੍ਰਣਾਲੀ",
    },
    customers: {
      title: "ਅਸੀਂ ਕਿਨ੍ਹਾਂ ਲਈ ਪੁਰਜ਼ੇ ਬਣਾਉਂਦੇ ਹਾਂ",
      intro: "",
      seeAll: "ਸਾਰੇ ਗਾਹਕ",
      otherGroup: "ਅਤੇ ਹੋਰ",
    },
    works: {
      title: "ਪ੍ਰੋਜੈਕਟ",
      intro:
        "ਕੁਝ ਤਾਜ਼ਾ ਕੰਮ: ਗਾਹਕ ਨੂੰ ਕੀ ਚਾਹੀਦਾ ਸੀ, ਅਸੀਂ ਕੀ ਬਣਾਇਆ, ਅਤੇ ਨਤੀਜਾ ਕਿਵੇਂ ਰਿਹਾ।",
      seeAll: "ਸਾਰੇ ਪ੍ਰੋਜੈਕਟ",
      readStory: "ਪ੍ਰੋਜੈਕਟ ਪੜ੍ਹੋ",
      productTitle: "ਇਸ ਪੁਰਜ਼ੇ ਵਾਲੇ ਪ੍ਰੋਜੈਕਟ",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    blog: {
      title: "ਕਾਰਖ਼ਾਨੇ ਤੋਂ ਲੇਖ",
      intro:
        "ਮਸ਼ੀਨਾਂ ’ਤੇ ਅਸੀਂ ਜੋ ਸਿੱਖ ਰਹੇ ਹਾਂ, ਉਨ੍ਹਾਂ ਦੀ ਕਲਮ ਤੋਂ ਜੋ ਇਹ ਮਸ਼ੀਨਾਂ ਚਲਾਉਂਦੇ ਹਨ।",
      seeAll: "ਸਾਰੇ ਲੇਖ",
      readMore: "ਲੇਖ ਪੜ੍ਹੋ",
      by: "ਲੇਖਕ: {author}",
      more: "ਕਾਰਖ਼ਾਨੇ ਤੋਂ ਹੋਰ ਲੇਖ",
    },
    stats: {
      title: "ਅੰਕੜਿਆਂ ਵਿੱਚ",
    },
    strengths: {
      title: "ਖ਼ਰੀਦਦਾਰ ਸਾਨੂੰ ਕਿਉਂ ਚੁਣਦੇ ਹਨ",
      intro: "",
    },
    equipment: {
      title: "ਕਾਰਖ਼ਾਨੇ ਦੀਆਂ ਮਸ਼ੀਨਾਂ",
      intro: "",
    },
    process: {
      title: "ਡਰਾਇੰਗ ਤੋਂ ਸਪੁਰਦਗੀ ਤੱਕ",
      intro: "",
    },
    testimonials: {
      title: "ਸਾਡੇ ਗਾਹਕਾਂ ਵੱਲੋਂ",
    },
    credentials: {
      title: "ਖ਼ਰੀਦਦਾਰ ਸਾਡੇ ’ਤੇ ਭਰੋਸਾ ਕਿਉਂ ਕਰਦੇ ਹਨ",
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
      whatsappMessage: `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${name}, ਮੈਨੂੰ ਇੱਕ ਪੁਰਜ਼ੇ ਦੀ ਕੀਮਤ ਚਾਹੀਦੀ ਹੈ।`,
    },
    cta: {
      rfq: {
        title: "ਸਾਨੂੰ ਡਰਾਇੰਗ ਭੇਜੋ।",
        intro:
          "ਡਰਾਇੰਗ ਜਾਂ ਮਾਡਲ, ਸਮੱਗਰੀ ਅਤੇ ਮਾਤਰਾ ਕਾਫ਼ੀ ਹਨ। ਹਰ ਬੇਨਤੀ ਇੱਕ ਇੰਜੀਨੀਅਰ ਪੜ੍ਹਦਾ ਹੈ ਅਤੇ ਦੋ ਕੰਮਕਾਜੀ ਦਿਨਾਂ ਵਿੱਚ ਕੀਮਤ ਦੱਸਦਾ ਹੈ।",
      },
      twoView: {
        title: "ਪ੍ਰੋਜੈਕਟ ਸ਼ੁਰੂ ਕਰੋ",
        quoteTitle: "ਕੀਮਤ ਮੰਗੋ",
        quoteBody:
          "ਆਪਣੀਆਂ ਡਰਾਇੰਗਾਂ ਦਾ ਲਿੰਕ, ਸਮੱਗਰੀ ਅਤੇ ਮਾਤਰਾ ਭੇਜੋ। ਅਸੀਂ ਦੋ ਕੰਮਕਾਜੀ ਦਿਨਾਂ ਵਿੱਚ ਕੀਮਤ ਦੱਸਦੇ ਹਾਂ।",
        callTitle: "ਇੰਜੀਨੀਅਰ ਨਾਲ ਗੱਲ ਕਰੋ",
        callBody:
          "ਡਿਜ਼ਾਈਨ, ਟੌਲਰੈਂਸ ਜਾਂ ਜ਼ਰੂਰੀ ਆਰਡਰ ਬਾਰੇ ਸਵਾਲ ਹੋਵੇ ਤਾਂ ਸਾਨੂੰ ਕਾਲ ਕਰੋ।",
      },
    },
    faq: {
      title: "ਆਮ ਸਵਾਲ",
      all: "ਸਾਰੇ ਸਵਾਲ",
    },
    enquiry: {
      title: "ਕੀਮਤ ਮੰਗੋ",
      intro:
        "ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਡਰਾਇੰਗ, ਸਮੱਗਰੀ ਅਤੇ ਮਾਤਰਾ ਕਾਫ਼ੀ ਹਨ। ਹਰ ਬੇਨਤੀ ਇੱਕ ਇੰਜੀਨੀਅਰ ਪੜ੍ਹਦਾ ਹੈ ਅਤੇ ਦੋ ਕੰਮਕਾਜੀ ਦਿਨਾਂ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦਾ ਹੈ।",
    },
    contact: {
      addressTitle: "ਕਾਰਖ਼ਾਨਾ",
      phoneTitle: "ਫ਼ੋਨ",
      faxTitle: "ਫ਼ੈਕਸ",
      emailTitle: "ਈਮੇਲ",
      hoursTitle: "ਸਮਾਂ",
      mapTitle: `${name} ਤੱਕ ਦਾ ਨਕਸ਼ਾ`,
    },
    footer: {
      drawnBy: "ਡਰਾਇੰਗ ਕਰਤਾ",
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
      product: "ਪੁਰਜ਼ਾ",
      quantity: "ਮਾਤਰਾ",
      material: "ਸਮੱਗਰੀ",
      drawingsUrl: "ਤੁਹਾਡੀਆਂ ਡਰਾਇੰਗਾਂ ਦਾ ਲਿੰਕ",
      drawingsHint:
        "ਤੁਹਾਡੀਆਂ ਡਰਾਇੰਗਾਂ ਜਾਂ ਮਾਡਲਾਂ (PDF, STEP, DXF) ਦਾ ਸਾਂਝਾ ਫੋਲਡਰ ਜਾਂ ਫ਼ਾਈਲ ਟ੍ਰਾਂਸਫ਼ਰ ਲਿੰਕ।",
      message: "ਸਾਨੂੰ ਪੁਰਜ਼ੇ ਬਾਰੇ ਦੱਸੋ",
      submit: "ਬੇਨਤੀ ਭੇਜੋ",
      reply:
        "ਅਸੀਂ ਦੋ ਕੰਮਕਾਜੀ ਦਿਨਾਂ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦੇ ਹਾਂ। ਤੁਹਾਡਾ ਵੇਰਵਾ ਅਤੇ ਡਰਾਇੰਗਾਂ ਸਿਰਫ਼ ਕੀਮਤ ਦੱਸਣ ਲਈ ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।",
      notification: {
        subject: `${name} ਦੀ ਵੈੱਬਸਾਈਟ ਤੋਂ ਕੀਮਤ ਦੀ ਨਵੀਂ ਬੇਨਤੀ`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
