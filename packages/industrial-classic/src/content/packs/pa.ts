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
        customers: "ਭਾਈਵਾਲ",
        blog: "ਖ਼ਬਰਾਂ",
        about: "ਸਾਡੇ ਬਾਰੇ",
        faq: "ਆਮ ਸਵਾਲ",
        contact: "ਸੰਪਰਕ ਕਰੋ",
        enquiry: "ਕੋਟੇਸ਼ਨ ਮੰਗੋ",
        home: "ਮੁੱਖ ਪੰਨਾ",
      },
      allProducts: "ਸਾਰੇ ਉਤਪਾਦ",
      hotItems: "ਮਸ਼ਹੂਰ ਉਤਪਾਦ",
      main: "ਮੁੱਖ",
      footer: "ਪੰਨੇ ਦਾ ਹੇਠਲਾ ਹਿੱਸਾ",
      breadcrumb: "ਨੈਵੀਗੇਸ਼ਨ ਮਾਰਗ",
      language: "ਭਾਸ਼ਾ",
    },
    skipToContent: "ਸਮੱਗਰੀ ’ਤੇ ਜਾਓ",
    menu: "ਮੀਨੂ",
    logoHome: `${name} ਮੁੱਖ ਪੰਨਾ`,
    enquire: "ਕੋਟੇਸ਼ਨ ਮੰਗੋ",
    hotline: "ਗਾਹਕ ਸੇਵਾ ਹੌਟਲਾਈਨ",
    callPhone: "{phone} ’ਤੇ ਕਾਲ ਕਰੋ",
    switchToDark: "ਗੂੜ੍ਹੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    switchToLight: "ਹਲਕੇ ਮੋਡ ਵਿੱਚ ਬਦਲੋ",
    photoPlaceholder: "ਫੋਟੋ:",
    hero: {
      title: "ਉੱਚ ਗੁਣਵੱਤਾ ਵਾਲੀ ਛਪਾਈ,",
      highlight: city ? `${city} ਵਿੱਚ ਬਣੀ` : "ਸਾਡੀ ਆਪਣੀ ਫ਼ੈਕਟਰੀ ਵਿੱਚ",
      intro: `${name} ਆਪਣੀ ਫ਼ੈਕਟਰੀ ਵਿੱਚ ਆਰਡਰ ਮੁਤਾਬਕ ਛਪਾਈ ਕਰਦੀ ਹੈ। ਸਾਨੂੰ ਆਕਾਰ, ਮਾਤਰਾ ਅਤੇ ਰੰਗ ਦੱਸੋ: ਅਸੀਂ ਕੋਟੇਸ਼ਨ ਦਿੰਦੇ ਹਾਂ, ਪਰੂਫ਼ ਬਣਾਉਂਦੇ ਹਾਂ, ਛਾਪਦੇ ਹਾਂ ਅਤੇ ਪਹੁੰਚਾ ਦਿੰਦੇ ਹਾਂ।`,
      browse: "ਉਤਪਾਦ ਵੇਖੋ",
    },
    products: {
      title: "ਅਸੀਂ ਕੀ ਬਣਾਉਂਦੇ ਹਾਂ",
      intro: "ਹਰ ਉਤਪਾਦ ਲੜੀ ਇੱਕੋ ਛੱਤ ਹੇਠ।",
      seeAll: "ਸਾਰੇ ਉਤਪਾਦ ਵੇਖੋ",
      count: "{count} ਉਤਪਾਦ",
      countOne: "1 ਉਤਪਾਦ",
      featured: {
        title: "ਮਸ਼ਹੂਰ ਉਤਪਾਦ",
        intro: "ਸਾਡੇ ਸਭ ਤੋਂ ਵੱਧ ਮੰਗੇ ਜਾਂਦੇ ਉਤਪਾਦ।",
        seeAll: "ਸਾਰੇ ਉਤਪਾਦ",
      },
      category: {
        highlights: "ਅਸੀਂ ਕੀ ਪੇਸ਼ ਕਰਦੇ ਹਾਂ",
        products: "ਉਤਪਾਦ",
        others: "ਹੋਰ ਸ਼੍ਰੇਣੀਆਂ",
      },
      detail: {
        sku: "ਮਾਡਲ",
        highlights: "ਖ਼ਾਸ ਗੱਲਾਂ",
        specs: "ਵੇਰਵੇ",
        minimumOrder: "ਘੱਟੋ-ਘੱਟ ਆਰਡਰ",
        leadTime: "ਤਿਆਰੀ ਦਾ ਸਮਾਂ",
        downloads: "ਡਾਊਨਲੋਡ",
        related: "ਇਸ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਹੋਰ",
        showImage: "{total} ਵਿੱਚੋਂ ਫੋਟੋ {number}",
        openFull: "ਪੂਰੇ ਆਕਾਰ ਦੀ ਫੋਟੋ ਖੋਲ੍ਹੋ",
      },
      quote: {
        title: "ਕੋਟੇਸ਼ਨ ਮੰਗੋ",
        body: "ਵੇਰਵਿਆਂ ਲਈ ਸਾਨੂੰ ਕਾਲ ਜਾਂ ਈਮੇਲ ਕਰੋ। ਛੇਤੀ ਕੋਟੇਸ਼ਨ ਲਈ ਇਹ ਗੱਲਾਂ ਜ਼ਰੂਰ ਦੱਸੋ:",
        include: ["ਉਤਪਾਦ ਦਾ ਆਕਾਰ", "ਮਾਤਰਾ", "ਛਪਾਈ ਦੇ ਰੰਗ", "ਫ਼ਿਨਿਸ਼ਿੰਗ"],
        or: "ਜਾਂ ਕੋਟੇਸ਼ਨ ਫ਼ਾਰਮ ਰਾਹੀਂ ਆਪਣੇ ਵੇਰਵੇ ਭੇਜੋ।",
        action: "ਕੋਟੇਸ਼ਨ ਬੇਨਤੀ ਵਿੱਚ ਜੋੜੋ",
      },
    },
    customers: {
      title: "ਸਾਡੇ ਭਾਈਵਾਲ",
      intro:
        "ਕੁਝ ਬ੍ਰਾਂਡ ਅਤੇ ਅਦਾਰੇ ਜਿਨ੍ਹਾਂ ਨਾਲ ਅਸੀਂ ਕੰਮ ਕਰਦੇ ਹਾਂ, ਅੰਤਰਰਾਸ਼ਟਰੀ ਨਾਵਾਂ ਤੋਂ ਲੈ ਕੇ ਸਥਾਨਕ ਪਸੰਦੀਦਾ ਨਾਵਾਂ ਤੱਕ।",
      seeAll: "ਸਾਰੇ ਭਾਈਵਾਲ ਵੇਖੋ",
      otherGroup: "ਅਤੇ ਹੋਰ",
    },
    blog: {
      title: "ਫ਼ੈਕਟਰੀ ਤੋਂ ਖ਼ਬਰਾਂ",
      intro: "ਸਾਡੀ ਫ਼ੈਕਟਰੀ ਤੋਂ ਨਵੀਆਂ ਖ਼ਬਰਾਂ ਅਤੇ ਕੰਮ ਦੀਆਂ ਗੱਲਾਂ।",
      seeAll: "ਸਾਰੀਆਂ ਖ਼ਬਰਾਂ",
      readMore: "ਲੇਖ ਪੜ੍ਹੋ",
      by: "ਲੇਖਕ: {author}",
      more: "ਹੋਰ ਖ਼ਬਰਾਂ",
    },
    stats: {
      title: "ਮੁੱਖ ਤੱਥ",
    },
    strengths: {
      title: `${name} ਹੀ ਕਿਉਂ`,
      intro:
        "ਪ੍ਰੀ-ਪ੍ਰੈੱਸ ਅਤੇ ਛਪਾਈ ਸਾਡੀ ਆਪਣੀ ਫ਼ੈਕਟਰੀ ਵਿੱਚ: ਤੇਜ਼ ਉਤਪਾਦਨ, ਉੱਚ ਗੁਣਵੱਤਾ ਅਤੇ ਵਾਜਬ ਕੀਮਤ।",
    },
    equipment: {
      title: "ਪੂਰੀਆਂ ਮਸ਼ੀਨਾਂ, ਪੱਕਾ ਗੁਣਵੱਤਾ ਕੰਟਰੋਲ",
      intro: "ਉਹ ਪ੍ਰੈੱਸਾਂ ਅਤੇ ਮਸ਼ੀਨਾਂ ਜਿਨ੍ਹਾਂ ’ਤੇ ਹਰ ਕੰਮ ਚੱਲਦਾ ਹੈ।",
    },
    commitment: {
      title: "ਸਾਡਾ ਵਾਅਦਾ",
    },
    contactLinks: {
      title: "ਜਾਂ ਸਿੱਧਾ ਸੰਪਰਕ ਕਰੋ",
      call: "ਕਾਲ",
      text: "ਟੈਕਸਟ",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "ਈਮੇਲ",
      whatsappMessage: `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${name}, ਮੈਂ ਕੋਟੇਸ਼ਨ ਬਾਰੇ ਪੁੱਛਣਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ।`,
    },
    cta: {
      hotline: {
        title: "ਗਾਹਕ ਸੇਵਾ ਹੌਟਲਾਈਨ",
        titleWithoutPhone: "ਸਾਨੂੰ ਆਪਣੇ ਕੰਮ ਬਾਰੇ ਦੱਸੋ",
        introWithoutPhone:
          "ਸਾਨੂੰ ਆਕਾਰ, ਮਾਤਰਾ ਅਤੇ ਰੰਗ ਭੇਜੋ, ਅਸੀਂ ਕੋਟੇਸ਼ਨ ਨਾਲ ਜਵਾਬ ਦੇਵਾਂਗੇ।",
        action: "ਸੰਪਰਕ ਕਰੋ",
      },
      band: {
        title: "ਛਪਾਈ ਲਈ ਤਿਆਰ ਹੋ?",
        intro: "ਸਾਨੂੰ ਆਕਾਰ, ਮਾਤਰਾ ਅਤੇ ਰੰਗ ਦੱਸੋ, ਅਸੀਂ ਕੋਟੇਸ਼ਨ ਨਾਲ ਜਵਾਬ ਦੇਵਾਂਗੇ।",
      },
    },
    faq: {
      title: "ਅਕਸਰ ਪੁੱਛੇ ਜਾਂਦੇ ਸਵਾਲ",
      intro:
        "ਆਰਡਰ ਬਾਰੇ ਛੋਟੇ ਜਵਾਬ। ਹੋਰ ਕਿਸੇ ਵੀ ਗੱਲ ਲਈ ਸਾਡੀ ਹੌਟਲਾਈਨ ’ਤੇ ਕਾਲ ਕਰੋ।",
      all: "ਸਾਰੇ ਸਵਾਲ",
    },
    enquiry: {
      detailsTitle: "ਤੁਹਾਡੇ ਵੇਰਵੇ",
      jobTitle: "ਕੰਮ ਦੇ ਵੇਰਵੇ",
      asideTitle: "ਗੱਲ ਕਰਨਾ ਪਸੰਦ ਕਰੋਗੇ?",
      asideBody:
        "ਸਾਡੀ ਗਾਹਕ ਸੇਵਾ ਹੌਟਲਾਈਨ ’ਤੇ ਕਾਲ ਕਰੋ, ਜਾਂ ਆਪਣੀ ਆਰਟਵਰਕ ਅਤੇ ਲੋੜਾਂ ਸਿੱਧੀਆਂ ਈਮੇਲ ਕਰੋ।",
    },
    contact: {
      addressTitle: "ਪਤਾ",
      phoneTitle: "ਫ਼ੋਨ",
      faxTitle: "ਫ਼ੈਕਸ",
      emailTitle: "ਈਮੇਲ",
      quoteEmailTitle: "ਕੋਟੇਸ਼ਨਾਂ",
      hoursTitle: "ਖੁੱਲ੍ਹਣ ਦਾ ਸਮਾਂ",
      mapTitle: `${name} ਤੱਕ ਦਾ ਨਕਸ਼ਾ`,
      openMap: "Google Maps ਵਿੱਚ ਖੋਲ੍ਹੋ",
      formTitle: "ਸਾਨੂੰ ਸੁਨੇਹਾ ਭੇਜੋ",
    },
    footer: {
      products: "ਉਤਪਾਦ",
      company: "ਕੰਪਨੀ",
      contact: "ਸੰਪਰਕ",
      social: "ਸਾਨੂੰ ਫ਼ਾਲੋ ਕਰੋ",
      privacy: "ਗੋਪਨੀਯਤਾ",
      rights: "ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।",
    },
    form: {
      name: "ਸੰਪਰਕ ਵਿਅਕਤੀ",
      company: "ਕੰਪਨੀ",
      email: "ਈਮੇਲ",
      phone: "ਫ਼ੋਨ",
      product: "ਉਤਪਾਦ",
      material: "ਸਮੱਗਰੀ",
      colors: "ਰੰਗ",
      size: "ਆਕਾਰ",
      quantity: "ਮਾਤਰਾ",
      message: "ਸੁਨੇਹਾ",
      submit: "ਭੇਜੋ",
      reply:
        "ਅਸੀਂ ਇੱਕ ਕੰਮ ਵਾਲੇ ਦਿਨ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦੇ ਹਾਂ। ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਤੁਹਾਨੂੰ ਜਵਾਬ ਦੇਣ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।",
      notification: {
        subject: `${name} ਦੀ ਵੈੱਬਸਾਈਟ ਤੋਂ ਨਵੀਂ ਕੋਟੇਸ਼ਨ ਬੇਨਤੀ`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
