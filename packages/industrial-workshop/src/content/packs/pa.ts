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
        customers: "ਗਾਹਕ",
        works: "ਸਾਡਾ ਕੰਮ",
        blog: "ਫ਼ੈਕਟਰੀ ਦੇ ਨੋਟ",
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
    hotline: "ਹੌਟਲਾਈਨ",
    callPhone: "{phone} ’ਤੇ ਕਾਲ ਕਰੋ",
    ticketNumber: "ਨੰ. {number}",
    sectionNumber: "ਸ਼ੀਟ {number}",
    switchToDark: "ਗੂੜ੍ਹੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    switchToLight: "ਹਲਕੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    photoPlaceholder: "ਫੋਟੋ:",
    stars: "5 ਵਿੱਚੋਂ {score} ਤਾਰੇ",
    hero: {
      title: "ਆਰਡਰ ’ਤੇ ਤਿਆਰ, ਸਾਡੀ ਆਪਣੀ ਫ਼ੈਕਟਰੀ ਵਿੱਚ।",
      intro: city
        ? `${name} ${city} ਵਿੱਚ ਆਰਡਰ ਮੁਤਾਬਕ ਬਣਾਉਂਦੀ ਹੈ। ਸਾਨੂੰ ਉਤਪਾਦ ਅਤੇ ਮਾਤਰਾ ਦੱਸੋ: ਅਸੀਂ ਕੋਟੇਸ਼ਨ ਦਿੰਦੇ ਹਾਂ, ਨਮੂਨਾ ਬਣਾਉਂਦੇ ਹਾਂ, ਕੰਮ ਪੂਰਾ ਕਰਦੇ ਹਾਂ ਅਤੇ ਭੇਜ ਦਿੰਦੇ ਹਾਂ।`
        : `${name} ਆਰਡਰ ਮੁਤਾਬਕ ਬਣਾਉਂਦੀ ਹੈ। ਸਾਨੂੰ ਉਤਪਾਦ ਅਤੇ ਮਾਤਰਾ ਦੱਸੋ: ਅਸੀਂ ਕੋਟੇਸ਼ਨ ਦਿੰਦੇ ਹਾਂ, ਨਮੂਨਾ ਬਣਾਉਂਦੇ ਹਾਂ, ਕੰਮ ਪੂਰਾ ਕਰਦੇ ਹਾਂ ਅਤੇ ਭੇਜ ਦਿੰਦੇ ਹਾਂ।`,
      ticket: {
        founded: "ਸਥਾਪਨਾ",
        location: "ਵਰਕਸ਼ਾਪ",
        hours: "ਫ਼ੈਕਟਰੀ ਖੁੱਲ੍ਹਣ ਦਾ ਸਮਾਂ",
      },
    },
    products: {
      title: "ਸਾਡੇ ਉਤਪਾਦ",
      intro:
        "ਸਾਡੀ ਬਣਾਈ ਹਰ ਚੀਜ਼, ਸ਼੍ਰੇਣੀ ਅਨੁਸਾਰ। ਸਾਨੂੰ ਦੱਸੋ ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ ਅਤੇ ਕਿੰਨਾ, ਅਸੀਂ ਕੋਟੇਸ਼ਨ ਦੇਵਾਂਗੇ।",
      seeAll: "ਸਾਰੇ ਉਤਪਾਦ",
      count: "{count} ਉਤਪਾਦ",
      countOne: "1 ਉਤਪਾਦ",
      featured: {
        title: "ਸਭ ਤੋਂ ਵੱਧ ਮੰਗੇ ਜਾਂਦੇ",
        intro: "ਉਹ ਕੰਮ ਜੋ ਹਰ ਹਫ਼ਤੇ ਸਾਡੀ ਫ਼ੈਕਟਰੀ ਵਿੱਚ ਮੁੜ ਆਉਂਦੇ ਹਨ।",
      },
      detail: {
        sku: "SKU",
        highlights: "ਖ਼ਾਸ ਗੱਲਾਂ",
        specs: "ਵੇਰਵੇ",
        minimumOrder: "ਘੱਟੋ-ਘੱਟ ਆਰਡਰ",
        leadTime: "ਤਿਆਰੀ ਦਾ ਸਮਾਂ",
        downloads: "ਡਾਊਨਲੋਡ",
        related: "ਸੰਬੰਧਿਤ ਉਤਪਾਦ",
        enquire: "ਇਸ ਉਤਪਾਦ ਦੀ ਕੋਟੇਸ਼ਨ ਲਓ",
        showImage: "ਫੋਟੋ {number} ਦਿਖਾਓ",
      },
    },
    customers: {
      title: "ਅਸੀਂ ਕਿਨ੍ਹਾਂ ਲਈ ਬਣਾਉਂਦੇ ਹਾਂ",
      intro: "",
      seeAll: "ਸਾਰੇ ਗਾਹਕ",
      otherGroup: "ਅਤੇ ਹੋਰ",
    },
    works: {
      title: "ਸਾਡਾ ਕੰਮ",
      intro:
        "ਕੁਝ ਤਾਜ਼ਾ ਕੰਮ: ਗਾਹਕ ਨੂੰ ਕੀ ਚਾਹੀਦਾ ਸੀ, ਅਸੀਂ ਕੀ ਬਣਾਇਆ, ਅਤੇ ਨਤੀਜਾ ਕਿਵੇਂ ਰਿਹਾ।",
      seeAll: "ਸਾਰੇ ਕੰਮ",
      readStory: "ਕਹਾਣੀ ਪੜ੍ਹੋ",
      productTitle: "ਇਸ ਉਤਪਾਦ ਨਾਲ ਬਣੇ ਕੰਮ",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    blog: {
      title: "ਫ਼ੈਕਟਰੀ ਤੋਂ ਨੋਟ",
      intro:
        "ਕੰਮ ਕਰਦਿਆਂ ਜੋ ਅਸੀਂ ਸਿੱਖਦੇ ਹਾਂ, ਲਿਖ ਕੇ: ਆਰਡਰ ਕਿਵੇਂ ਤਿਆਰ ਕਰਨਾ ਹੈ, ਕੀ ਚੁਣਨਾ ਹੈ, ਅਤੇ ਫ਼ੈਕਟਰੀ ਦੀਆਂ ਖ਼ਬਰਾਂ।",
      seeAll: "ਸਾਰੇ ਨੋਟ",
      readMore: "ਨੋਟ ਪੜ੍ਹੋ",
      by: "ਲੇਖਕ: {author}",
      more: "ਫ਼ੈਕਟਰੀ ਤੋਂ ਹੋਰ ਨੋਟ",
    },
    stats: {
      title: "ਅੰਕੜਿਆਂ ਵਿੱਚ",
    },
    strengths: {
      title: "ਗਾਹਕ ਸਾਨੂੰ ਕਿਉਂ ਚੁਣਦੇ ਹਨ",
      intro: "",
    },
    equipment: {
      title: "ਅਸੀਂ ਇਹ ਕਿਸ ਨਾਲ ਬਣਾਉਂਦੇ ਹਾਂ",
      intro: "",
    },
    process: {
      title: "ਆਰਡਰ ਕਿਵੇਂ ਚੱਲਦਾ ਹੈ",
      intro: "",
    },
    samples: {
      action: "ਨਮੂਨਿਆਂ ਦਾ ਪੈਕ ਮੰਗੋ",
    },
    testimonials: {
      title: "ਸਾਡੇ ਗਾਹਕਾਂ ਵੱਲੋਂ",
    },
    credentials: {
      title: "ਗਾਹਕ ਸਾਡੇ ’ਤੇ ਭਰੋਸਾ ਕਿਉਂ ਕਰਦੇ ਹਨ",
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
      whatsappMessage: `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${name}, ਮੈਨੂੰ ਤੁਹਾਡੇ ਉਤਪਾਦਾਂ ਬਾਰੇ ਪੁੱਛਗਿੱਛ ਕਰਨੀ ਹੈ।`,
    },
    cta: {
      hotline: {
        title: "ਫ਼ੈਕਟਰੀ ਨੂੰ ਫ਼ੋਨ ਕਰੋ।",
        intro:
          "ਜੋ ਫ਼ੋਨ ਚੁੱਕਦਾ ਹੈ, ਉਹੀ ਮਸ਼ੀਨਾਂ ਚਲਾਉਂਦਾ ਹੈ। ਸਾਨੂੰ ਦੱਸੋ ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ, ਅਸੀਂ ਦੱਸਾਂਗੇ ਕਿਵੇਂ ਅਤੇ ਕਦੋਂ ਤੱਕ।",
        titleWithoutPhone: "ਕੰਮ ਸ਼ੁਰੂ ਕਰੋ।",
        introWithoutPhone:
          "ਸਾਨੂੰ ਉਤਪਾਦ ਅਤੇ ਮਾਤਰਾ ਦੱਸੋ, ਅਸੀਂ ਦੱਸਾਂਗੇ ਕਿਵੇਂ ਅਤੇ ਕਦੋਂ ਤੱਕ।",
      },
      split: {
        title: "ਕੰਮ ਸ਼ੁਰੂ ਕਰੋ",
        writeTitle: "ਸਾਨੂੰ ਲਿਖੋ",
        writeBody:
          "ਉਤਪਾਦ, ਮਾਤਰਾ ਅਤੇ ਆਪਣੀ ਆਰਟਵਰਕ ਦਾ ਲਿੰਕ ਭੇਜੋ। ਅਸੀਂ ਇੱਕ ਕੰਮ ਵਾਲੇ ਦਿਨ ਵਿੱਚ ਕੋਟੇਸ਼ਨ ਦਿੰਦੇ ਹਾਂ।",
        callTitle: "ਸਾਨੂੰ ਫ਼ੋਨ ਕਰੋ",
        callBody: "ਜ਼ਰੂਰੀ ਕੰਮ ਜਾਂ ਛੋਟੇ ਸਵਾਲ ਲਈ ਫ਼ੈਕਟਰੀ ਨੂੰ ਫ਼ੋਨ ਕਰੋ।",
      },
    },
    faq: {
      title: "ਆਮ ਸਵਾਲ",
      all: "ਸਾਰੇ ਸਵਾਲ",
    },
    enquiry: {
      title: "ਕੋਟੇਸ਼ਨ ਮੰਗੋ",
      intro:
        "ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਉਤਪਾਦ ਅਤੇ ਮਾਤਰਾ ਹੀ ਕਾਫ਼ੀ ਹੈ। ਅਸੀਂ ਹਰ ਪੁੱਛਗਿੱਛ ਆਪ ਪੜ੍ਹਦੇ ਹਾਂ ਅਤੇ ਇੱਕ ਕੰਮ ਵਾਲੇ ਦਿਨ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦੇ ਹਾਂ।",
    },
    contact: {
      addressTitle: "ਵਰਕਸ਼ਾਪ",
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
      product: "ਉਤਪਾਦ",
      quantity: "ਮਾਤਰਾ",
      message: "ਸਾਨੂੰ ਦੱਸੋ ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ",
      submit: "ਪੁੱਛਗਿੱਛ ਭੇਜੋ",
      reply:
        "ਅਸੀਂ ਇੱਕ ਕੰਮ ਵਾਲੇ ਦਿਨ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦੇ ਹਾਂ। ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਤੁਹਾਨੂੰ ਜਵਾਬ ਦੇਣ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।",
      notification: {
        subject: `${name} ਦੀ ਵੈੱਬਸਾਈਟ ਤੋਂ ਨਵੀਂ ਪੁੱਛਗਿੱਛ`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
