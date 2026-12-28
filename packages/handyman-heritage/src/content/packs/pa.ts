import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Punjabi wording in Gurmukhi script, addressing the visitor as ਤੁਸੀਂ. */
export async function pa(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    years,
    founded,
    rating,
    reviewCount,
    reviewSource,
    generations,
  } = await getCompanyFacts(locale);
  const ordinals = [
    "ਪਹਿਲੀ ਪੀੜ੍ਹੀ",
    "ਦੂਜੀ ਪੀੜ੍ਹੀ",
    "ਤੀਜੀ ਪੀੜ੍ਹੀ",
    "ਚੌਥੀ ਪੀੜ੍ਹੀ",
    "ਪੰਜਵੀਂ ਪੀੜ੍ਹੀ",
    "ਛੇਵੀਂ ਪੀੜ੍ਹੀ",
  ];
  const generation = ordinals[generations - 1]?.toLocaleLowerCase(locale);
  return {
    nav: {
      links: {
        services: "ਸੇਵਾਵਾਂ",
        works: "ਕੀਤੇ ਕੰਮ",
        blog: "ਦੁਕਾਨ ਦੇ ਨੋਟ",
        specials: "ਖ਼ਾਸ ਪੇਸ਼ਕਸ਼ਾਂ",
        serviceAreas: "ਸੇਵਾ ਖੇਤਰ",
        reviews: "ਸਮੀਖਿਆਵਾਂ",
        about: "ਸਾਡੀ ਕਹਾਣੀ",
        faq: "ਸਵਾਲ-ਜਵਾਬ",
        contact: "ਸੰਪਰਕ",
        home: "ਮੁੱਖ ਪੰਨਾ",
      },
      main: "ਮੁੱਖ",
      footer: "ਫੁੱਟਰ",
      breadcrumb: "ਬ੍ਰੈੱਡਕ੍ਰੰਬ",
      language: "ਭਾਸ਼ਾ",
    },
    skipToContent: "ਸਮੱਗਰੀ 'ਤੇ ਜਾਓ",
    menu: "ਮੀਨੂ",
    logoHome: `${name} ਦਾ ਮੁੱਖ ਪੰਨਾ`,
    callPhone: `${phone} 'ਤੇ ਕਾਲ ਕਰੋ`,
    bookOnline: "ਔਨਲਾਈਨ ਬੁੱਕ ਕਰੋ",
    requestService: "ਘਰ ਆਉਣ ਲਈ ਬੇਨਤੀ ਕਰੋ",
    switchToDark: "ਡਾਰਕ ਮੋਡ 'ਤੇ ਜਾਓ",
    switchToLight: "ਲਾਈਟ ਮੋਡ 'ਤੇ ਜਾਓ",
    photoPlaceholder: "ਫ਼ੋਟੋ:",
    starsLabel: "ਤਾਰੇ (5 ਵਿੱਚੋਂ)",
    seal: {
      established: founded ? `ਸਥਾਪਨਾ ${founded}` : "ਪਰਿਵਾਰਕ ਕਾਰੋਬਾਰ",
      label: founded ? `${name}, ${founded} ਵਿੱਚ ਸਥਾਪਿਤ` : name,
    },
    header: {
      since: founded
        ? `${founded} ਤੋਂ ਪਰਿਵਾਰ ਵੱਲੋਂ ਚਲਾਇਆ ਜਾ ਰਿਹਾ`
        : "ਪਰਿਵਾਰ ਵੱਲੋਂ ਚਲਾਇਆ ਜਾ ਰਿਹਾ",
      callUs: "ਦੁਕਾਨ 'ਤੇ ਫ਼ੋਨ ਕਰੋ",
    },
    hero: {
      seal: {
        kicker: [city, generation].filter(Boolean).join(", "),
        title: "ਗੱਡੀ 'ਤੇ ਸਾਡਾ ਨਾਂ ਲਿਖਿਆ ਹੈ, ਇਸ ਲਈ ਅਸੀਂ ਕੰਮ ਸਹੀ ਕਰਦੇ ਹਾਂ।",
      },
      storefront: {
        title: "ਉਹੀ ਪਰਿਵਾਰ, ਉਹੀ ਫ਼ੋਨ ਨੰਬਰ, ਕੰਮ ਦਾ ਉਹੀ ਮਿਆਰ।",
        visit: "ਦੁਕਾਨ 'ਤੇ ਆਓ",
        photoAlt: `${name} ਦੀ ਦੁਕਾਨ ਦਾ ਅਗਲਾ ਹਿੱਸਾ`,
        photoBrief:
          "ਪੇਂਟ ਕੀਤੇ ਸਾਈਨ ਵਾਲਾ ਦੁਕਾਨ ਦਾ ਅਗਲਾ ਹਿੱਸਾ, ਸਾਹਮਣੇ ਕੰਮ ਵਾਲੀ ਗੱਡੀ ਖੜ੍ਹੀ",
      },
    },
    credentials: {
      title: "ਪ੍ਰਮਾਣ-ਪੱਤਰ",
      license: "ਲਾਇਸੈਂਸ",
      insured: "ਬੀਮਾ",
      bonded: "ਬਾਂਡ",
      bondedValue: "ਬਾਂਡਡ",
      rating: "ਰੇਟਿੰਗ",
      reviewCount: "{count} ਸਮੀਖਿਆਵਾਂ",
      verify: "{platform} 'ਤੇ ਵੇਖੋ",
      years: "ਕਾਰੋਬਾਰ ਵਿੱਚ",
      yearsValue: years ? `${years} ਸਾਲ` : "",
      certifications: "ਸਰਟੀਫਿਕੇਸ਼ਨ",
      guarantees: "ਗਾਰੰਟੀਆਂ",
      memberOf: "ਮੈਂਬਰ",
    },
    timeline: {
      title: "ਨਾਂ ਦੇ ਪਿੱਛੇ ਦਾ ਪਰਿਵਾਰ",
      intro: years
        ? `${years} ਸਾਲ, ਮਾਪਿਆਂ ਤੋਂ ਬੱਚਿਆਂ ਤੱਕ, ਹਰ ਵਾਰ ਉਹੀ ਵਾਅਦਾ।`
        : "ਮਾਪਿਆਂ ਤੋਂ ਬੱਚਿਆਂ ਤੱਕ, ਹਰ ਵਾਰ ਉਹੀ ਵਾਅਦਾ।",
      ordinals,
    },
    services: {
      title: "ਅਸੀਂ ਕੀ ਕਰਦੇ ਹਾਂ",
      ledgerTitle: "ਸਾਡਾ ਕੰਮ, ਕਿੱਤੇ ਅਨੁਸਾਰ",
      seeAll: "ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਵੇਖੋ",
      priceFrom: "ਸ਼ੁਰੂਆਤੀ ਕੀਮਤ",
      priceStartingAt: "ਸ਼ੁਰੂਆਤੀ ਕੀਮਤ",
      freeEstimate: "ਮੁਫ਼ਤ ਅੰਦਾਜ਼ਾ",
      detail: {
        signs: "ਨਿਸ਼ਾਨੀਆਂ ਕਿ ਹੁਣ ਫ਼ੋਨ ਕਰਨ ਦਾ ਸਮਾਂ ਹੈ",
        related: "ਸਬੰਧਤ ਕੰਮ",
        available247: "ਐਮਰਜੈਂਸੀ ਕਾਲਾਂ ਦਿਨ-ਰਾਤ ਸੁਣੀਆਂ ਜਾਂਦੀਆਂ ਹਨ",
        book: "ਇਹ ਕੰਮ ਬੁੱਕ ਕਰੋ",
        photoBrief: "ਕੰਮ ਚੱਲ ਰਿਹਾ ਹੈ",
      },
    },
    staff: "ਲਾਇਸੈਂਸਸ਼ੁਦਾ ਕਾਰੀਗਰ",
    reviews: {
      title: "ਮੁਹੱਲੇ ਦੀਆਂ ਚਿੱਠੀਆਂ",
      columnTitle: "ਸਾਡੇ ਗਾਹਕ ਸਾਨੂੰ ਕੀ ਦੱਸਦੇ ਹਨ",
      leave: "ਸਾਨੂੰ ਸਮੀਖਿਆ ਦਿਓ",
      readMore: "ਹੋਰ ਸਮੀਖਿਆਵਾਂ ਪੜ੍ਹੋ",
      readOn: `${reviewSource || "Google"} 'ਤੇ ਪੜ੍ਹੋ`,
      date: "ਨੂੰ, ਸਰੋਤ:",
      average: `ਔਸਤ ਰੇਟਿੰਗ ${rating}`,
      fromReviews: `· ${reviewCount} ਸਮੀਖਿਆਵਾਂ`,
      onSource: `· ${reviewSource} 'ਤੇ`,
    },
    guarantee: {
      title: "ਸਾਡੇ ਕੰਮ ਦੀ ਗਾਰੰਟੀ",
      intro:
        "ਅਸੀਂ ਹਰ ਕੰਮ 'ਤੇ ਆਪਣੇ ਪਰਿਵਾਰ ਦਾ ਨਾਂ ਲਾਉਂਦੇ ਹਾਂ। ਜੇ ਸਾਡਾ ਕੰਮ ਟਿਕਦਾ ਨਹੀਂ, ਤਾਂ ਸਾਨੂੰ ਫ਼ੋਨ ਕਰੋ, ਅਸੀਂ ਵਾਪਸ ਆ ਕੇ ਉਸ ਨੂੰ ਠੀਕ ਕਰਾਂਗੇ।",
      signed: "ਦਸਤਖ਼ਤ",
    },
    specials: {
      seeAll: "ਸਾਰੀਆਂ ਪੇਸ਼ਕਸ਼ਾਂ ਵੇਖੋ",
      title: "ਮੌਜੂਦਾ ਪੇਸ਼ਕਸ਼ਾਂ",
      intro: "ਫ਼ੋਨ ਕਰਦੇ ਸਮੇਂ ਪੇਸ਼ਕਸ਼ ਦਾ ਜ਼ਿਕਰ ਕਰੋ। ਹਰ ਫੇਰੀ 'ਤੇ ਇੱਕ।",
      expires: "ਆਖ਼ਰੀ ਮਿਤੀ:",
      claim: "ਲੈਣ ਲਈ ਫ਼ੋਨ ਕਰੋ",
    },
    works: {
      title: "ਸਾਡੀ ਕੰਮ ਦੀ ਵਹੀ ਵਿੱਚੋਂ",
      intro: "ਪਰਿਵਾਰ ਦੀ ਵਹੀ ਵਿੱਚੋਂ ਕੁਝ ਕੰਮ, ਉਸ ਦਿਨ ਖਿੱਚੀਆਂ ਫ਼ੋਟੋਆਂ ਸਮੇਤ।",
      seeAll: "ਪੂਰੀ ਵਹੀ ਵੇਖੋ",
      readStory: "ਕੰਮ ਦਾ ਵੇਰਵਾ ਪੜ੍ਹੋ",
      serviceTitle: "ਇਸ ਵਰਗੇ ਕੰਮ, ਸਾਡੀ ਵਹੀ ਵਿੱਚੋਂ",
      areaTitle: "ਨੇੜੇ ਕੀਤੇ ਕੰਮ",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    blog: {
      title: "ਦੁਕਾਨ ਤੋਂ ਕੁਝ ਨੋਟ",
      intro:
        "ਜੋ ਕੁਝ ਪਰਿਵਾਰ ਨੇ ਲੋਕਾਂ ਦੀਆਂ ਬੇਸਮੈਂਟਾਂ ਵਿੱਚ ਸਿੱਖਿਆ, ਕੰਮਾਂ ਦੇ ਵਿਚਕਾਰ ਲਿਖਿਆ ਹੋਇਆ।",
      seeAll: "ਦੁਕਾਨ ਦੇ ਸਾਰੇ ਨੋਟ ਪੜ੍ਹੋ",
      readMore: "ਨੋਟ ਪੜ੍ਹੋ",
      by: "ਲੇਖਕ: {author}",
      more: "ਦੁਕਾਨ ਤੋਂ ਹੋਰ ਨੋਟ",
    },
    cta: {
      signboard: {
        title: "ਦੁਕਾਨ 'ਤੇ ਫ਼ੋਨ ਕਰੋ। ਫ਼ੋਨ ਅਸਲੀ ਇਨਸਾਨ ਚੁੱਕਦਾ ਹੈ।",
        body: "ਸੋਮਵਾਰ ਤੋਂ ਸ਼ਨੀਵਾਰ ਤੱਕ ਸਮਾਂ ਮਿਲਦਾ ਹੈ, ਆਮ ਤੌਰ 'ਤੇ ਉਸੇ ਹਫ਼ਤੇ।",
      },
      card: {
        title: "ਸਾਡਾ ਨੰਬਰ ਫ਼ੋਨ ਕੋਲ ਰੱਖੋ",
        intro:
          "ਸਾਡਾ ਜ਼ਿਆਦਾਤਰ ਕੰਮ ਉਨ੍ਹਾਂ ਗਾਹਕਾਂ ਤੋਂ ਆਉਂਦਾ ਹੈ ਜੋ ਸਾਲਾਂ ਬਾਅਦ ਸਾਨੂੰ ਫਿਰ ਫ਼ੋਨ ਕਰਦੇ ਹਨ।",
      },
    },
    footer: {
      motto: "ਜਿਸ 'ਤੇ ਸਾਡਾ ਨਾਂ ਹੈ, ਉਸ ਦੀ ਜ਼ਿੰਮੇਵਾਰੀ ਸਾਡੀ ਹੈ।",
      visit: "ਆਓ ਜਾਂ ਫ਼ੋਨ ਕਰੋ",
      allAreas: "ਸਾਰੇ ਖੇਤਰ",
      rights: "ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।",
      privacy: "ਪਰਦੇਦਾਰੀ",
      sitemap: "ਸਾਈਟਮੈਪ",
    },
    areas: {
      title: city
        ? `${city} ਅਤੇ ਉਸ ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੀ ਸੇਵਾ ਵਿੱਚ`
        : "ਅਸੀਂ ਕਿੱਥੇ ਕੰਮ ਕਰਦੇ ਹਾਂ",
      intro:
        "ਤੁਹਾਡਾ ਸ਼ਹਿਰ ਨਹੀਂ ਦਿਸਦਾ? ਫ਼ੋਨ ਕਰਕੇ ਪੁੱਛੋ। ਜੇ ਅਸੀਂ ਉੱਥੇ ਪਹੁੰਚ ਸਕਦੇ ਹਾਂ, ਤਾਂ ਅਸੀਂ ਆਵਾਂਗੇ।",
      home: "ਸਾਡਾ ਟਿਕਾਣਾ",
      mapTitle: `${name} ਦੇ ਸੇਵਾ ਖੇਤਰ ਦਾ ਨਕਸ਼ਾ`,
      postalCodesCovered: "ਸ਼ਾਮਲ ਡਾਕ ਕੋਡ:",
    },
    contact: {
      callOrText: "ਫ਼ੋਨ ਜਾਂ ਮੈਸੇਜ ਕਰੋ",
      hours: "ਦੁਕਾਨ ਦਾ ਸਮਾਂ",
      shop: "ਦੁਕਾਨ",
      mapTitle: `${name} ਤੱਕ ਪਹੁੰਚਣ ਦਾ ਨਕਸ਼ਾ`,
    },
    contactLinks: {
      call: `${phone} 'ਤੇ ਕਾਲ ਕਰੋ`,
      text: "ਮੈਸੇਜ ਭੇਜੋ",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "ਈਮੇਲ ਭੇਜੋ",
      whatsappMessage: `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${name}, ਮੈਂ ਇੱਕ ਕੰਮ ਬਾਰੇ ਜਾਣਕਾਰੀ ਲੈਣੀ ਹੈ।`,
    },
    faq: {
      title: "ਸਵਾਲ ਜੋ ਅਸੀਂ ਅਕਸਰ ਸੁਣਦੇ ਹਾਂ",
      all: "ਸਾਰੇ ਸਵਾਲ",
    },
    team: {
      title: "ਪਰਿਵਾਰ ਅਤੇ ਟੀਮ",
      portrait: "ਤਸਵੀਰ:",
      since: "ਸ਼ਾਮਲ ਹੋਏ:",
    },
    form: {
      name: "ਪੂਰਾ ਨਾਂ",
      phone: "ਫ਼ੋਨ",
      email: "ਈਮੇਲ",
      address: "ਗਲੀ ਦਾ ਪਤਾ",
      postalCode: "ਡਾਕ ਕੋਡ",
      service: "ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ?",
      somethingElse: "ਕੁਝ ਹੋਰ",
      date: "ਪਸੰਦੀਦਾ ਮਿਤੀ",
      window: {
        label: "ਸਮੇਂ ਦੀ ਮਿਆਦ",
        any: "ਕਿਸੇ ਵੀ ਸਮੇਂ",
        morning: "ਸਵੇਰ (8–12)",
        afternoon: "ਦੁਪਹਿਰ (12–4)",
        evening: "ਸ਼ਾਮ (4–7)",
      },
      details: "ਸਾਨੂੰ ਦੱਸੋ ਕੀ ਹੋ ਰਿਹਾ ਹੈ",
      smsConsent: "ਮੁਲਾਕਾਤ ਦੀ ਪੁਸ਼ਟੀ ਲਈ ਮੈਨੂੰ ਮੈਸੇਜ ਭੇਜੋ।",
      callback: `ਅਸੀਂ ਉਸੇ ਕੰਮ ਵਾਲੇ ਦਿਨ ਵਾਪਸ ਫ਼ੋਨ ਕਰਦੇ ਹਾਂ। ਜੇ ਉਡੀਕ ਨਹੀਂ ਹੋ ਸਕਦੀ, ਤਾਂ ${phone} 'ਤੇ ਫ਼ੋਨ ਕਰੋ।`,
      notification: {
        subject: `ਸੇਵਾ ਲਈ ਨਵੀਂ ਬੇਨਤੀ – ${name} ਵੈੱਬਸਾਈਟ`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
