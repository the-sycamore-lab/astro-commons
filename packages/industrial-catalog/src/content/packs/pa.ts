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
        distributors: "ਡਿਸਟ੍ਰੀਬਿਊਟਰ",
        downloads: "ਡਾਊਨਲੋਡ",
        quality: "ਗੁਣਵੱਤਾ",
        customers: "ਗਾਹਕ",
        works: "ਕੇਸ ਸਟੱਡੀਆਂ",
        blog: "ਖ਼ਬਰਾਂ",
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
    findDistributor: "ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਲੱਭੋ",
    callPhone: "{phone} ’ਤੇ ਕਾਲ ਕਰੋ",
    folio: "ਪੰਨਾ {number}",
    switchToDark: "ਗੂੜ੍ਹੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    switchToLight: "ਹਲਕੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    photoPlaceholder: "ਫੋਟੋ:",
    stars: "5 ਵਿੱਚੋਂ {score} ਤਾਰੇ",
    hero: {
      title: "ਪੂਰੀ ਰੇਂਜ, ਪਾਰਟ ਨੰਬਰ ਮੁਤਾਬਕ।",
      intro: city
        ? `${name} ${city} ਵਿੱਚ ਆਪਣੀਆਂ ਉਤਪਾਦ ਲਾਈਨਾਂ ਖ਼ੁਦ ਡਿਜ਼ਾਈਨ ਕਰਦੀ ਅਤੇ ਬਣਾਉਂਦੀ ਹੈ। ਪੁਰਜ਼ਾ ਲੱਭੋ, ਉਸ ਦੀ ਡਾਟਾਸ਼ੀਟ ਡਾਊਨਲੋਡ ਕਰੋ, ਅਤੇ ਆਪਣੇ ਨੇੜਲੇ ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਤੋਂ ਜਾਂ ਸਿੱਧਾ ਫ਼ੈਕਟਰੀ ਤੋਂ ਖ਼ਰੀਦੋ।`
        : `${name} ਆਪਣੀਆਂ ਉਤਪਾਦ ਲਾਈਨਾਂ ਖ਼ੁਦ ਡਿਜ਼ਾਈਨ ਕਰਦੀ ਅਤੇ ਬਣਾਉਂਦੀ ਹੈ। ਪੁਰਜ਼ਾ ਲੱਭੋ, ਉਸ ਦੀ ਡਾਟਾਸ਼ੀਟ ਡਾਊਨਲੋਡ ਕਰੋ, ਅਤੇ ਆਪਣੇ ਨੇੜਲੇ ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਤੋਂ ਜਾਂ ਸਿੱਧਾ ਫ਼ੈਕਟਰੀ ਤੋਂ ਖ਼ਰੀਦੋ।`,
      browse: "ਪੂਰੀ ਰੇਂਜ ਵੇਖੋ",
      contents: "ਇਸ ਕੈਟਾਲਾਗ ਵਿੱਚ",
      edition: "ਕੈਟਾਲਾਗ {year}",
    },
    products: {
      title: "ਰੇਂਜ",
      intro:
        "ਸਾਡੀ ਬਣਾਈ ਹਰ ਉਤਪਾਦ ਲਾਈਨ, ਭਾਗ ਮੁਤਾਬਕ। ਹਰ ਪੁਰਜ਼ੇ ਦਾ ਆਪਣਾ ਨੰਬਰ, ਵੇਰਵੇ ਅਤੇ ਡਾਟਾਸ਼ੀਟ ਹੈ।",
      seeAll: "ਪੂਰੀ ਰੇਂਜ",
      count: "{count} ਪੁਰਜ਼ੇ",
      countOne: "1 ਪੁਰਜ਼ਾ",
      index: "ਕੈਟਾਲਾਗ ਦੇ ਭਾਗ",
      section: "ਭਾਗ",
      featured: {
        title: "ਸਭ ਤੋਂ ਵੱਧ ਮੰਗੇ ਜਾਣ ਵਾਲੇ",
        intro:
          "ਉਹ ਪੁਰਜ਼ੇ ਜੋ ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਸ਼ੈਲਫ਼ ’ਤੇ ਰੱਖਦੇ ਹਨ ਅਤੇ ਇੰਜੀਨੀਅਰ ਨੰਬਰ ਲੈ ਕੇ ਮੰਗਦੇ ਹਨ।",
      },
      detail: {
        sku: "ਪਾਰਟ ਨੰਬਰ",
        highlights: "ਖ਼ਾਸੀਅਤਾਂ",
        specs: "ਵੇਰਵੇ",
        minimumOrder: "ਘੱਟੋ-ਘੱਟ ਆਰਡਰ",
        leadTime: "ਡਿਲੀਵਰੀ ਦਾ ਸਮਾਂ",
        downloads: "ਡਾਟਾਸ਼ੀਟਾਂ ਅਤੇ ਡਾਊਨਲੋਡ",
        related: "ਸੰਬੰਧਿਤ ਪੁਰਜ਼ੇ",
        enquire: "ਇਸ ਪੁਰਜ਼ੇ ਦੀ ਕੀਮਤ ਮੰਗੋ",
        showImage: "ਫੋਟੋ {number} ਦਿਖਾਓ",
      },
    },
    customers: {
      title: "ਇਨ੍ਹਾਂ ਵੱਲੋਂ ਚੁਣੇ ਗਏ",
      intro: "",
      seeAll: "ਸਾਰੇ ਗਾਹਕ",
      otherGroup: "ਅਤੇ ਹੋਰ",
    },
    works: {
      title: "ਕੇਸ ਸਟੱਡੀਆਂ",
      intro:
        "ਸਾਡੇ ਪੁਰਜ਼ੇ ਕਿੱਥੇ ਕੰਮ ਆਏ: ਥਾਂ ਨੂੰ ਕੀ ਲੋੜ ਸੀ, ਅਸੀਂ ਕੀ ਸਪਲਾਈ ਕੀਤਾ, ਅਤੇ ਇਹ ਕਿੰਨਾ ਟਿਕਿਆ ਹੈ।",
      seeAll: "ਸਾਰੀਆਂ ਕੇਸ ਸਟੱਡੀਆਂ",
      readStory: "ਕੇਸ ਸਟੱਡੀ ਪੜ੍ਹੋ",
      productTitle: "ਇਹ ਪੁਰਜ਼ਾ ਕਿੱਥੇ ਲੱਗਿਆ ਹੈ",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    blog: {
      title: "ਪਲਾਂਟ ਤੋਂ ਲਿਖਤਾਂ",
      intro: "ਪੁਰਜ਼ੇ ਬਣਾਉਣ ਵਾਲਿਆਂ ਵੱਲੋਂ ਖ਼ਬਰਾਂ ਅਤੇ ਤਕਨੀਕੀ ਲਿਖਤਾਂ।",
      seeAll: "ਸਾਰੀਆਂ ਲਿਖਤਾਂ",
      readMore: "ਲਿਖਤ ਪੜ੍ਹੋ",
      by: "ਲੇਖਕ: {author}",
      more: "ਪਲਾਂਟ ਤੋਂ ਹੋਰ ਲਿਖਤਾਂ",
    },
    stats: {
      title: "ਅੰਕੜਿਆਂ ਵਿੱਚ",
    },
    strengths: {
      title: "ਨਿਰਮਾਤਾ ਤੋਂ ਹੀ ਕਿਉਂ ਖ਼ਰੀਦੋ",
      intro: "",
    },
    testimonials: {
      title: "ਸਾਡੇ ਗਾਹਕਾਂ ਵੱਲੋਂ",
    },
    credentials: {
      title: "ਮਨਜ਼ੂਰੀਆਂ ਅਤੇ ਯੋਗਤਾਵਾਂ",
      reviewCount: "{count} ਸਮੀਖਿਆਵਾਂ",
      platformLink: "{platform} ’ਤੇ ਸਮੀਖਿਆਵਾਂ",
      experience: "ਤਜਰਬਾ",
      years: "{years} ਸਾਲਾਂ ਤੋਂ ਕਾਰੋਬਾਰ ਵਿੱਚ",
      certifications: "ਪ੍ਰਮਾਣੀਕਰਨ",
      affiliations: "ਇਨ੍ਹਾਂ ਦੇ ਮੈਂਬਰ",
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
      whatsappMessage: `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${name}, ਮੈਂ ਇੱਕ ਪੁਰਜ਼ੇ ਬਾਰੇ ਪੁੱਛਣਾ ਹੈ।`,
    },
    cta: {
      distributor: {
        title: "ਆਪਣੇ ਨੇੜੇ ਖ਼ਰੀਦੋ।",
        intro:
          "ਸਾਡੇ ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਪੂਰੀ ਰੇਂਜ ਸਟਾਕ ਵਿੱਚ ਰੱਖਦੇ ਹਨ। ਆਪਣੇ ਇਲਾਕੇ ਵਾਲਾ ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਲੱਭੋ, ਜਾਂ ਫ਼ੈਕਟਰੀ ਤੋਂ ਕੀਮਤ ਮੰਗੋ।",
        titleWithoutDistributors: "ਫ਼ੈਕਟਰੀ ਤੋਂ ਪੁੱਛੋ।",
        introWithoutDistributors:
          "ਪਾਰਟ ਨੰਬਰ ਅਤੇ ਮਾਤਰਾ ਭੇਜੋ, ਅਸੀਂ ਇੱਕ ਕੰਮ ਵਾਲੇ ਦਿਨ ਦੇ ਅੰਦਰ ਕੀਮਤ ਦੱਸਾਂਗੇ।",
      },
      twoWays: {
        title: "ਖ਼ਰੀਦਣ ਦੇ ਦੋ ਤਰੀਕੇ",
        distributorTitle: "ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਰਾਹੀਂ",
        distributorBody:
          "ਸਟਾਕ ਵਾਲੇ ਪੁਰਜ਼ੇ, ਸਥਾਨਕ ਡਿਲੀਵਰੀ ਅਤੇ ਖਾਤੇ ਦੀਆਂ ਉਹ ਸ਼ਰਤਾਂ ਜੋ ਤੁਹਾਡੇ ਕੋਲ ਪਹਿਲਾਂ ਤੋਂ ਹਨ।",
        factoryTitle: "ਫ਼ੈਕਟਰੀ ਤੋਂ ਸਿੱਧਾ",
        factoryBody:
          "ਪ੍ਰੋਜੈਕਟ ਮਾਤਰਾਵਾਂ, ਖ਼ਾਸ ਆਰਡਰ ’ਤੇ ਬਣੇ ਪੁਰਜ਼ੇ ਅਤੇ ਜੋ ਵੀ ਸ਼ੈਲਫ਼ ’ਤੇ ਨਹੀਂ ਹੈ, ਉਸ ਦੀ ਕੀਮਤ ਅਸੀਂ ਦੱਸਦੇ ਹਾਂ।",
      },
    },
    distributors: {
      title: "ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਲੱਭੋ",
      intro:
        "ਸਾਡੇ ਪੁਰਜ਼ੇ ਪੂਰੇ ਖੇਤਰ ਦੇ ਡਿਸਟ੍ਰੀਬਿਊਟਰਾਂ ਕੋਲ ਸਟਾਕ ਵਿੱਚ ਹੁੰਦੇ ਹਨ। ਆਪਣੇ ਇਲਾਕੇ ਵਾਲੇ ਡਿਸਟ੍ਰੀਬਿਊਟਰ ਤੋਂ ਖ਼ਰੀਦੋ, ਜਾਂ ਸਾਡੇ ਤੋਂ ਕੀਮਤ ਮੰਗੋ।",
      seeAll: "ਸਾਰੇ ਡਿਸਟ੍ਰੀਬਿਊਟਰ",
      area: "ਇਲਾਕਾ",
      phone: "ਫ਼ੋਨ",
      email: "ਈਮੇਲ",
      website: "ਵੈੱਬਸਾਈਟ",
    },
    downloads: {
      title: "ਡਾਊਨਲੋਡ",
      intro:
        "ਹਰ ਉਸ ਪੁਰਜ਼ੇ ਦੀ ਡਾਟਾਸ਼ੀਟ ਜਿਸ ਦੀ ਹੈ, ਅਤੇ ਸਾਡੇ ਕੈਟਾਲਾਗ ਤੇ ਗਾਈਡਾਂ, PDF ਵਿੱਚ।",
      general: "ਕੈਟਾਲਾਗ ਅਤੇ ਗਾਈਡਾਂ",
      products: "ਪੁਰਜ਼ੇ ਮੁਤਾਬਕ ਡਾਟਾਸ਼ੀਟਾਂ",
      seeAll: "ਸਾਰੇ ਡਾਊਨਲੋਡ",
    },
    quality: {
      title: "ਗੁਣਵੱਤਾ",
      intro:
        "ਸਾਡੇ ਕੋਲ ਮੌਜੂਦ ਸਰਟੀਫ਼ਿਕੇਟ, ਉਨ੍ਹਾਂ ਦੇ ਨੰਬਰਾਂ ਸਮੇਤ ਤਾਂ ਜੋ ਤੁਸੀਂ ਜਾਂਚ ਸਕੋ, ਅਤੇ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਹਰ ਪੁਰਜ਼ੇ ਦੀ ਜਾਂਚ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ।",
      certificates: "ਸਰਟੀਫ਼ਿਕੇਟ",
      number: "ਨੰਬਰ",
      issuer: "ਜਾਰੀ ਕਰਤਾ",
      validUntil: "ਇਸ ਤਾਰੀਖ਼ ਤੱਕ ਵੈਧ",
      document: "{name} (PDF)",
      inspection: "ਅਸੀਂ ਜਾਂਚ ਕਿਵੇਂ ਕਰਦੇ ਹਾਂ",
      seeAll: "ਸਾਡੀ ਗੁਣਵੱਤਾ ਪ੍ਰਣਾਲੀ",
    },
    faq: {
      title: "ਆਮ ਸਵਾਲ",
      all: "ਸਾਰੇ ਸਵਾਲ",
    },
    enquiry: {
      title: "ਕੀਮਤ ਮੰਗੋ",
      intro:
        "ਪਾਰਟ ਨੰਬਰ ਅਤੇ ਮਾਤਰਾ ਨਾਲ ਸ਼ੁਰੂ ਕਰਨਾ ਕਾਫ਼ੀ ਹੈ। ਇੰਜੀਨੀਅਰ ਹਰ ਬੇਨਤੀ ਪੜ੍ਹਦਾ ਹੈ ਅਤੇ ਇੱਕ ਕੰਮ ਵਾਲੇ ਦਿਨ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦਾ ਹੈ।",
    },
    contact: {
      addressTitle: "ਫ਼ੈਕਟਰੀ",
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
      product: "ਪਾਰਟ ਨੰਬਰ ਜਾਂ ਉਤਪਾਦ",
      quantity: "ਮਾਤਰਾ",
      message: "ਸਾਨੂੰ ਆਪਣੀ ਵਰਤੋਂ ਬਾਰੇ ਦੱਸੋ",
      submit: "ਬੇਨਤੀ ਭੇਜੋ",
      reply:
        "ਅਸੀਂ ਇੱਕ ਕੰਮ ਵਾਲੇ ਦਿਨ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦੇ ਹਾਂ। ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਤੁਹਾਨੂੰ ਜਵਾਬ ਦੇਣ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।",
      notification: {
        subject: `${name} ਦੀ ਵੈੱਬਸਾਈਟ ਤੋਂ ਕੀਮਤ ਦੀ ਨਵੀਂ ਬੇਨਤੀ`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
