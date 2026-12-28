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
        industries: "ਉਦਯੋਗ",
        products: "ਉਤਪਾਦ",
        locations: "ਟਿਕਾਣੇ",
        distributors: "ਵਿਤਰਕ",
        downloads: "ਡਾਊਨਲੋਡ",
        quality: "ਗੁਣਵੱਤਾ",
        customers: "ਗਾਹਕ",
        works: "ਕੇਸ ਸਟੱਡੀਆਂ",
        blog: "ਨੋਟ",
        about: "ਸਾਡੇ ਬਾਰੇ",
        faq: "ਸਵਾਲ",
        contact: "ਸੰਪਰਕ",
        enquiry: "ਕੋਟੇਸ਼ਨ ਮੰਗੋ",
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
    enquire: "ਕੋਟੇਸ਼ਨ ਮੰਗੋ",
    findDistributor: "ਵਿਤਰਕ ਲੱਭੋ",
    contactSales: "ਵਿਕਰੀ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
    callPhone: "{phone} ’ਤੇ ਕਾਲ ਕਰੋ",
    switchToDark: "ਗੂੜ੍ਹੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    switchToLight: "ਹਲਕੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    photoPlaceholder: "ਫੋਟੋ:",
    stars: "5 ਵਿੱਚੋਂ {score} ਤਾਰੇ",
    hero: {
      title: "ਆਪਣੇ ਪਲਾਂਟਾਂ ਵਿੱਚ ਬਣਾਇਆ, ਉਸਾਰੀ ਕਰਨ ਵਾਲੇ ਉਦਯੋਗਾਂ ਨੂੰ ਭੇਜਿਆ।",
      intro: city
        ? `${name} ${city} ਤੋਂ ਚਲਾਇਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਹਰ ਪੁਰਜ਼ਾ ਆਪਣੇ ਪਲਾਂਟਾਂ ਵਿੱਚ ਬਣਾਉਂਦਾ ਹੈ। ਦੇਖੋ ਕਿ ਅਸੀਂ ਤੁਹਾਡੇ ਉਦਯੋਗ ਨੂੰ ਕੀ ਸਪਲਾਈ ਕਰਦੇ ਹਾਂ, ਅਤੇ ਆਪਣੇ ਖੇਤਰ ਦੇ ਵਿਕਰੀ ਦਫ਼ਤਰ ਨਾਲ ਗੱਲ ਕਰੋ।`
        : `${name} ਹਰ ਪੁਰਜ਼ਾ ਆਪਣੇ ਪਲਾਂਟਾਂ ਵਿੱਚ ਬਣਾਉਂਦਾ ਹੈ। ਦੇਖੋ ਕਿ ਅਸੀਂ ਤੁਹਾਡੇ ਉਦਯੋਗ ਨੂੰ ਕੀ ਸਪਲਾਈ ਕਰਦੇ ਹਾਂ, ਅਤੇ ਆਪਣੇ ਖੇਤਰ ਦੇ ਵਿਕਰੀ ਦਫ਼ਤਰ ਨਾਲ ਗੱਲ ਕਰੋ।`,
      industries: "ਅਸੀਂ ਜਿਨ੍ਹਾਂ ਉਦਯੋਗਾਂ ਦੀ ਸੇਵਾ ਕਰਦੇ ਹਾਂ",
      browse: "ਉਤਪਾਦ ਦੇਖੋ",
      markets: "ਸੇਵਾ ਵਾਲੇ ਬਾਜ਼ਾਰ",
    },
    products: {
      title: "ਉਤਪਾਦ ਲੜੀਆਂ",
      intro:
        "ਸਾਡੀ ਬਣਾਈ ਹਰ ਲੜੀ, ਪਾਰਟ ਨੰਬਰਾਂ, ਤਕਨੀਕੀ ਵੇਰਵਿਆਂ ਅਤੇ ਡੇਟਾਸ਼ੀਟਾਂ ਸਮੇਤ।",
      seeAll: "ਸਾਰੇ ਉਤਪਾਦ",
      count: "{count} ਉਤਪਾਦ",
      countOne: "1 ਉਤਪਾਦ",
      schedule: {
        category: "ਉਤਪਾਦ ਲੜੀ",
        summary: "ਸਾਰ",
        count: "ਉਤਪਾਦ",
        partNumbers: "ਪਾਰਟ ਨੰਬਰ",
      },
      featured: {
        title: "ਸਭ ਤੋਂ ਵੱਧ ਨਿਰਧਾਰਤ",
        intro: "ਹਰ ਲੜੀ ਵਿੱਚੋਂ ਉਹ ਪੁਰਜ਼ੇ ਜੋ ਸਾਡੇ ਗਾਹਕ ਸਭ ਤੋਂ ਵੱਧ ਮੰਗਵਾਉਂਦੇ ਹਨ।",
      },
      detail: {
        sku: "ਪਾਰਟ ਨੰ.",
        highlights: "ਖ਼ਾਸ ਗੱਲਾਂ",
        specs: "ਤਕਨੀਕੀ ਵੇਰਵੇ",
        minimumOrder: "ਘੱਟੋ-ਘੱਟ ਆਰਡਰ",
        leadTime: "ਡਿਲੀਵਰੀ ਦਾ ਸਮਾਂ",
        downloads: "ਡੇਟਾਸ਼ੀਟਾਂ ਅਤੇ ਡਾਊਨਲੋਡ",
        related: "ਸੰਬੰਧਿਤ ਉਤਪਾਦ",
        industries: "ਇੱਥੇ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ",
        enquire: "ਇਸ ਉਤਪਾਦ ਲਈ ਕੋਟੇਸ਼ਨ ਮੰਗੋ",
        showImage: "ਫੋਟੋ {number} ਦਿਖਾਓ",
      },
    },
    customers: {
      title: "ਸਾਡੇ ਗਾਹਕਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹਨ",
      intro: "",
      seeAll: "ਸਾਰੇ ਗਾਹਕ",
      otherGroup: "ਅਤੇ ਹੋਰ",
    },
    works: {
      title: "ਕੇਸ ਸਟੱਡੀਆਂ",
      intro:
        "ਸਾਡੇ ਪੁਰਜ਼ੇ ਕਿੱਥੇ ਕੰਮ ਆਏ: ਥਾਂ ਨੂੰ ਕੀ ਚਾਹੀਦਾ ਸੀ, ਅਸੀਂ ਕੀ ਸਪਲਾਈ ਕੀਤਾ, ਅਤੇ ਇਹ ਕਿੰਨਾ ਟਿਕਿਆ ਹੈ।",
      seeAll: "ਸਾਰੀਆਂ ਕੇਸ ਸਟੱਡੀਆਂ",
      readStory: "ਕੇਸ ਸਟੱਡੀ ਪੜ੍ਹੋ",
      productTitle: "ਇਹ ਉਤਪਾਦ ਕਿੱਥੇ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    blog: {
      title: "ਪਲਾਂਟਾਂ ਤੋਂ ਨੋਟ",
      intro:
        "ਸਾਡੇ ਇੰਜੀਨੀਅਰਾਂ ਅਤੇ ਸੇਲਜ਼ ਦਫ਼ਤਰਾਂ ਨੇ ਲਾਈਨ ਅਤੇ ਟੈਸਟ ਬੈਂਚ ’ਤੇ ਜੋ ਸਿੱਖਿਆ, ਉਹ ਸਾਡੇ ਪੁਰਜ਼ੇ ਚੁਣਨ ਅਤੇ ਖਰੀਦਣ ਵਾਲਿਆਂ ਲਈ ਲਿਖਿਆ ਹੈ।",
      seeAll: "ਸਾਰੇ ਨੋਟ",
      readMore: "ਨੋਟ ਪੜ੍ਹੋ",
      by: "ਲੇਖਕ: {author}",
      more: "ਹੋਰ ਨੋਟ",
    },
    stats: {
      title: "ਅੰਕੜਿਆਂ ਵਿੱਚ",
    },
    strengths: {
      title: "ਖਰੀਦਦਾਰ ਸਾਨੂੰ ਕਿਉਂ ਚੁਣਦੇ ਹਨ",
      intro: "",
    },
    testimonials: {
      title: "ਸਾਡੇ ਗਾਹਕਾਂ ਵੱਲੋਂ",
    },
    credentials: {
      title: "ਮਨਜ਼ੂਰੀਆਂ ਅਤੇ ਮੈਂਬਰਸ਼ਿਪਾਂ",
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
      whatsappMessage: `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${name}, ਮੈਨੂੰ ਇੱਕ ਉਤਪਾਦ ਬਾਰੇ ਵਿਕਰੀ ਨਾਲ ਗੱਲ ਕਰਨੀ ਹੈ।`,
    },
    ...paGroupText(),
    distributors: {
      title: "ਵਿਤਰਕ ਲੱਭੋ",
      intro:
        "ਸਾਡੇ ਪੁਰਜ਼ੇ ਵਿਤਰਕਾਂ ਕੋਲ ਵੀ ਸਟਾਕ ਵਿੱਚ ਹੁੰਦੇ ਹਨ। ਆਪਣੇ ਖੇਤਰ ਵਾਲੇ ਵਿਤਰਕ ਤੋਂ ਖਰੀਦੋ, ਜਾਂ ਸਾਡੇ ਤੋਂ ਕੋਟੇਸ਼ਨ ਮੰਗੋ।",
      seeAll: "ਸਾਰੇ ਵਿਤਰਕ",
      area: "ਕਵਰ ਕਰਦਾ ਹੈ",
      phone: "ਫ਼ੋਨ",
      email: "ਈਮੇਲ",
      website: "ਵੈੱਬਸਾਈਟ",
    },
    downloads: {
      title: "ਡਾਊਨਲੋਡ",
      intro:
        "ਹਰ ਉਸ ਉਤਪਾਦ ਦੀ ਡੇਟਾਸ਼ੀਟ ਜਿਸਦੀ ਹੈ, ਅਤੇ ਸਾਡੇ ਕੈਟਾਲੌਗ ਤੇ ਰਿਪੋਰਟਾਂ, PDF ਵਿੱਚ।",
      general: "ਕੈਟਾਲੌਗ ਅਤੇ ਰਿਪੋਰਟਾਂ",
      products: "ਉਤਪਾਦ ਅਨੁਸਾਰ ਡੇਟਾਸ਼ੀਟਾਂ",
      seeAll: "ਸਾਰੇ ਡਾਊਨਲੋਡ",
    },
    quality: {
      title: "ਗੁਣਵੱਤਾ",
      intro:
        "ਸਾਡੇ ਕੋਲ ਮੌਜੂਦ ਪ੍ਰਮਾਣ-ਪੱਤਰ, ਉਨ੍ਹਾਂ ਦੇ ਨੰਬਰਾਂ ਸਮੇਤ ਤਾਂ ਜੋ ਤੁਸੀਂ ਜਾਂਚ ਸਕੋ, ਅਤੇ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਹਰ ਬੈਚ ਦੀ ਜਾਂਚ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ।",
      certificates: "ਪ੍ਰਮਾਣ-ਪੱਤਰ",
      number: "ਨੰ.",
      issuer: "ਜਾਰੀ ਕਰਤਾ",
      validUntil: "ਇਸ ਤੱਕ ਜਾਇਜ਼",
      document: "{name} (PDF)",
      inspection: "ਅਸੀਂ ਜਾਂਚ ਕਿਵੇਂ ਕਰਦੇ ਹਾਂ",
      seeAll: "ਸਾਡੀ ਗੁਣਵੱਤਾ ਪ੍ਰਣਾਲੀ",
    },
    faq: {
      title: "ਆਮ ਸਵਾਲ",
      all: "ਸਾਰੇ ਸਵਾਲ",
    },
    enquiry: {
      title: "ਕੋਟੇਸ਼ਨ ਮੰਗੋ",
      intro:
        "ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਪਾਰਟ ਨੰਬਰ, ਸਾਲਾਨਾ ਮਾਤਰਾ ਅਤੇ ਡਿਲੀਵਰੀ ਵਾਲਾ ਦੇਸ਼ ਕਾਫ਼ੀ ਹਨ। ਉਸ ਦੇਸ਼ ਦਾ ਵਿਕਰੀ ਦਫ਼ਤਰ ਦੋ ਕੰਮਕਾਜੀ ਦਿਨਾਂ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦਾ ਹੈ।",
    },
    contact: {
      addressTitle: "ਮੁੱਖ ਦਫ਼ਤਰ",
      phoneTitle: "ਫ਼ੋਨ",
      faxTitle: "ਫ਼ੈਕਸ",
      emailTitle: "ਈਮੇਲ",
      hoursTitle: "ਕੰਮ ਦੇ ਘੰਟੇ",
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
      product: "ਉਤਪਾਦ ਜਾਂ ਪਾਰਟ ਨੰਬਰ",
      quantity: "ਸਾਲਾਨਾ ਮਾਤਰਾ",
      country: "ਡਿਲੀਵਰੀ ਵਾਲਾ ਦੇਸ਼",
      message: "ਸਾਨੂੰ ਪ੍ਰੋਗਰਾਮ ਬਾਰੇ ਦੱਸੋ",
      submit: "ਬੇਨਤੀ ਭੇਜੋ",
      reply:
        "ਅਸੀਂ ਦੋ ਕੰਮਕਾਜੀ ਦਿਨਾਂ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦੇ ਹਾਂ। ਤੁਹਾਡੇ ਵੇਰਵੇ ਸਿਰਫ਼ ਤੁਹਾਨੂੰ ਜਵਾਬ ਦੇਣ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਹਨ।",
      notification: {
        subject: `${name} ਵੈੱਬਸਾਈਟ ਤੋਂ ਕੋਟੇਸ਼ਨ ਦੀ ਨਵੀਂ ਬੇਨਤੀ`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
