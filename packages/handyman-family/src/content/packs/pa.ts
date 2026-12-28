import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Punjabi wording in Gurmukhi script, for the company in the given locale,
 * addressing the visitor as ਤੁਸੀਂ / ਆਪ.
 */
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
  } = await getCompanyFacts(locale);
  const onSource = reviewSource ? ` (${reviewSource} ’ਤੇ)` : "";
  return {
    nav: {
      links: {
        services: "ਅਸੀਂ ਕੀ ਠੀਕ ਕਰਦੇ ਹਾਂ",
        specials: "ਛੋਟਾਂ",
        serviceAreas: "ਅਸੀਂ ਕਿੱਥੇ ਕੰਮ ਕਰਦੇ ਹਾਂ",
        reviews: "ਗੁਆਂਢੀ ਕੀ ਕਹਿੰਦੇ ਹਨ",
        about: "ਸਾਡਾ ਪਰਿਵਾਰ",
        faq: "ਸਵਾਲ",
        contact: "ਸੰਪਰਕ ਕਰੋ",
        home: "ਮੁੱਖ ਪੰਨਾ",
        works: "ਸਾਡੇ ਕੀਤੇ ਕੰਮ",
        blog: "ਬਲੌਗ",
      },
      main: "ਮੁੱਖ",
      footer: "ਫੁੱਟਰ",
      breadcrumb: "ਬ੍ਰੈੱਡਕ੍ਰੰਬ",
      language: "ਭਾਸ਼ਾ",
    },
    skipToContent: "ਸਮੱਗਰੀ ’ਤੇ ਜਾਓ",
    menu: "ਮੀਨੂ",
    logoHome: `${name} ਮੁੱਖ ਪੰਨਾ`,
    callPhone: `${phone} ’ਤੇ ਕਾਲ ਕਰੋ`,
    bookOnline: "ਔਨਲਾਈਨ ਮੁਲਾਕਾਤ ਬੁੱਕ ਕਰੋ",
    requestService: "ਘਰ ਆਉਣ ਲਈ ਕਹੋ",
    switchToDark: "ਡਾਰਕ ਮੋਡ ’ਤੇ ਜਾਓ",
    switchToLight: "ਲਾਈਟ ਮੋਡ ’ਤੇ ਜਾਓ",
    photoPlaceholder: "ਫ਼ੋਟੋ:",
    starsLabel: "ਸਟਾਰ (5 ਵਿੱਚੋਂ)",
    ratedValue: `ਰੇਟਿੰਗ ${rating}${onSource}`,
    header: {
      hours: "ਖੁੱਲ੍ਹਾ {days}, {time}",
      answeredBy: "ਆਮ ਤੌਰ ’ਤੇ {name} ਫ਼ੋਨ ਚੁੱਕਦੇ ਹਨ।",
      call: "ਸਾਨੂੰ ਫ਼ੋਨ ਕਰੋ",
    },
    hero: {
      photo: {
        title:
          "ਅਸੀਂ ਚੀਜ਼ਾਂ ਠੀਕ ਕਰਨ ਵਾਲਾ ਇੱਕ ਪਰਿਵਾਰ ਹਾਂ, ਅਤੇ ਤੁਹਾਡੀ ਮਦਦ ਕਰਕੇ ਸਾਨੂੰ ਖ਼ੁਸ਼ੀ ਹੋਵੇਗੀ।",
        caption: "ਖੱਬੇ ਤੋਂ: {names}",
        ratingWithCount: `${reviewCount} ਗੁਆਂਢੀਆਂ ਵੱਲੋਂ ${rating} ਰੇਟਿੰਗ${onSource}`,
        photoAlt: `${name} ਪਰਿਵਾਰ ਦੁਕਾਨ ਦੇ ਬਾਹਰ ਇਕੱਠੇ`,
        photoBrief:
          "ਸਾਰਾ ਪਰਿਵਾਰ ਮੂਹਰਲੀਆਂ ਪੌੜੀਆਂ ’ਤੇ, ਸਾਰੇ ਕੰਮ ਵਾਲੇ ਕੱਪੜਿਆਂ ਵਿੱਚ, ਥੋੜ੍ਹਾ ਹੱਸਦੇ ਹੋਏ",
      },
      letter: {
        title: `${name} ਵੱਲੋਂ ਇੱਕ ਚਿੱਠੀ`,
        greeting: "ਪਿਆਰੇ ਗੁਆਂਢੀ ਜੀ,",
        body: [
          "ਅਸੀਂ ਇੱਕ ਛੋਟਾ ਪਰਿਵਾਰਕ ਕਾਰੋਬਾਰ ਹਾਂ। ਜਦੋਂ ਤੁਸੀਂ ਫ਼ੋਨ ਕਰਦੇ ਹੋ, ਸਾਡੇ ਵਿੱਚੋਂ ਕੋਈ ਚੁੱਕਦਾ ਹੈ, ਅਤੇ ਸਾਡੇ ਵਿੱਚੋਂ ਹੀ ਕੋਈ ਤੁਹਾਡੇ ਦਰਵਾਜ਼ੇ ’ਤੇ ਆਉਂਦਾ ਹੈ।",
          "ਅਸੀਂ ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕੀਮਤ ਦੱਸਦੇ ਹਾਂ, ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਸਫ਼ਾਈ ਕਰਦੇ ਹਾਂ, ਅਤੇ ਜੇ ਸਾਡੀ ਠੀਕ ਕੀਤੀ ਚੀਜ਼ ਫਿਰ ਖ਼ਰਾਬ ਹੋ ਜਾਵੇ, ਤਾਂ ਅਸੀਂ ਵਾਪਸ ਆਉਂਦੇ ਹਾਂ।",
          "ਸਾਨੂੰ ਯਾਦ ਕਰਨ ਲਈ ਧੰਨਵਾਦ। ਤੁਹਾਡੀ ਮਦਦ ਕਰਕੇ ਸਾਨੂੰ ਖ਼ੁਸ਼ੀ ਹੋਵੇਗੀ।",
        ],
        signOff: "ਧੰਨਵਾਦ ਸਹਿਤ,",
        photoAlt: `${name} ਪਰਿਵਾਰ`,
        photoBrief: "ਪਰਿਵਾਰ ਦੀ ਫ਼ੋਟੋ, ਚੌਰਸ ਕੱਟੀ ਹੋਈ",
      },
    },
    credentials: {
      label: "ਲਾਇਸੈਂਸ ਅਤੇ ਪ੍ਰਮਾਣ-ਪੱਤਰ",
      since: founded
        ? `${founded} ਤੋਂ ਪਰਿਵਾਰ ਵੱਲੋਂ ਚਲਾਇਆ ਜਾਂਦਾ`
        : "ਪਰਿਵਾਰ ਵੱਲੋਂ ਚਲਾਇਆ ਜਾਂਦਾ",
      reviewCount: "{count} ਰੀਵਿਊ",
      bonded: "ਬੌਂਡਡ",
      promises: "ਸਾਡੇ ਵਾਅਦੇ",
    },
    family: {
      title: "ਪਰਿਵਾਰ ਨੂੰ ਮਿਲੋ",
      intro:
        "ਅਸੀਂ ਬਹੁਤੇ ਨਹੀਂ ਹਾਂ, ਇਸ ਲਈ ਤੁਸੀਂ ਸਾਨੂੰ ਜਲਦੀ ਜਾਣ ਲਵੋਗੇ। ਇਹ ਉਹ ਲੋਕ ਹਨ ਜਿਨ੍ਹਾਂ ਨਾਲ ਤੁਸੀਂ ਗੱਲ ਕਰੋਗੇ, ਅਤੇ ਜੋ ਤੁਹਾਡੇ ਦਰਵਾਜ਼ੇ ’ਤੇ ਆਉਣਗੇ।",
      portrait: "{name} ਦੀ ਤਸਵੀਰ",
      since: "{year} ਤੋਂ ਸਾਡੇ ਨਾਲ",
      askAbout: "ਇਹਨਾਂ ਨੂੰ ਪੁੱਛੋ: {topic}",
    },
    story: {
      title: "ਅਸੀਂ ਕਿਵੇਂ ਸ਼ੁਰੂ ਕੀਤਾ",
      milestones: "ਰਸਤੇ ਵਿੱਚ",
    },
    community: {
      title: "ਜਦੋਂ ਅਸੀਂ ਕੰਮ ’ਤੇ ਨਹੀਂ ਹੁੰਦੇ",
      intro: city
        ? `${city} ਨੇ ਸਾਡਾ ਬਹੁਤ ਸਾਥ ਦਿੱਤਾ ਹੈ। ਕੰਮ ਤੋਂ ਬਾਅਦ ਤੁਸੀਂ ਸਾਨੂੰ ਇੱਥੇ ਮਿਲੋਗੇ।`
        : "ਕੰਮ ਤੋਂ ਬਾਅਦ ਤੁਸੀਂ ਸਾਨੂੰ ਇੱਥੇ ਮਿਲੋਗੇ।",
    },
    pricing: {
      title: "ਕਿੰਨਾ ਖ਼ਰਚਾ ਆਉਂਦਾ ਹੈ",
      intro:
        "ਕੋਈ ਅਚਾਨਕ ਫ਼ੀਸ ਨਹੀਂ ਅਤੇ ਕੋਈ ਜ਼ਬਰਦਸਤੀ ਵਾਧੂ ਕੰਮ ਨਹੀਂ। ਇਹ ਸਾਡੀਆਂ ਆਮ ਕੀਮਤਾਂ ਹਨ, ਅਤੇ ਅਸੀਂ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਹਮੇਸ਼ਾ ਪੂਰੀ ਰਕਮ ਦੱਸਾਂਗੇ।",
    },
    promises: {
      title: "ਸਾਡੇ ਵਾਅਦੇ",
      intro:
        "ਹਰ ਕੰਮ ’ਤੇ, ਸਾਡੇ ਵਿੱਚੋਂ ਜੋ ਵੀ ਆਵੇ। ਜੇ ਅਸੀਂ ਕੋਈ ਵਾਅਦਾ ਨਾ ਨਿਭਾਈਏ, ਤਾਂ ਸਾਨੂੰ ਦੱਸੋ।",
    },
    services: {
      title: "ਅਸੀਂ ਕਿਸ ਚੀਜ਼ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦੇ ਹਾਂ",
      listTitle: "ਸਾਡੇ ਸਾਰੇ ਕੰਮ",
      seeAll: "ਸਾਡੇ ਸਾਰੇ ਕੰਮ ਵੇਖੋ",
      priceFrom: "ਆਮ ਸ਼ੁਰੂਆਤੀ ਕੀਮਤ",
      freeEstimate: "ਮੁਫ਼ਤ ਅੰਦਾਜ਼ਾ",
      detail: {
        signs: "ਤੁਸੀਂ ਸ਼ਾਇਦ ਵੇਖੋ",
        related: "ਅਕਸਰ ਨਾਲ ਹੀ ਕੀਤੇ ਜਾਂਦੇ",
        book: "ਇਸ ਬਾਰੇ ਸਾਨੂੰ ਪੁੱਛੋ",
        priceNote: "ਕੋਈ ਵੀ ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਅਸੀਂ ਕੀਮਤ ਪੱਕੀ ਕਰਾਂਗੇ।",
        photoBrief: "ਚੱਲਦਾ ਕੰਮ",
      },
    },
    works: {
      title: "ਗੁਆਂਢੀਆਂ ਲਈ ਕੀਤੇ ਕੰਮ",
      intro:
        "ਹਾਲ ਹੀ ਦੇ ਕੁਝ ਕੰਮ, ਉਸ ਦਿਨ ਖਿੱਚੀਆਂ ਫ਼ੋਟੋਆਂ ਸਮੇਤ, ਅਤੇ ਪਹੁੰਚ ਕੇ ਸਾਨੂੰ ਕੀ ਮਿਲਿਆ।",
      seeAll: "ਸਾਡੇ ਸਾਰੇ ਕੀਤੇ ਕੰਮ ਵੇਖੋ",
      readStory: "ਪੜ੍ਹੋ ਕਿ ਕਿਵੇਂ ਹੋਇਆ",
      serviceTitle: "ਇਸ ਵਰਗੇ ਕੰਮ ਜੋ ਅਸੀਂ ਕੀਤੇ",
      areaTitle: "ਨੇੜੇ-ਤੇੜੇ ਸਾਡੇ ਕੀਤੇ ਕੰਮ",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    blog: {
      title: "ਸਾਡੇ ਪਰਿਵਾਰ ਵੱਲੋਂ ਸੁਝਾਅ",
      intro:
        "ਗੁਆਂਢੀਆਂ ਦੇ ਘਰ ਠੀਕ ਕਰਦਿਆਂ ਜੋ ਅਸੀਂ ਸਿੱਖਿਆ, ਉਹ ਲਿਖ ਦਿੱਤਾ ਹੈ ਤਾਂ ਜੋ ਤੁਹਾਡੇ ਵੀ ਕੰਮ ਆਵੇ।",
      seeAll: "ਸਾਡੇ ਸਾਰੇ ਸੁਝਾਅ ਪੜ੍ਹੋ",
      readMore: "ਪੂਰਾ ਪੜ੍ਹੋ",
      by: "ਲੇਖਕ: {author}",
      more: "ਸਾਡੇ ਹੋਰ ਸੁਝਾਅ",
    },
    reviews: {
      leave: "ਸਾਡੇ ਲਈ ਰੀਵਿਊ ਲਿਖੋ",
      notes: { title: "ਸਾਡੇ ਗੁਆਂਢੀਆਂ ਦੇ ਸੁਨੇਹੇ" },
      quote: { title: "ਗੁਆਂਢੀਆਂ ਦੇ ਮਿੱਠੇ ਬੋਲ" },
      summary: reviewCount
        ? `${reviewCount} ਰੀਵਿਊਆਂ ਤੋਂ ਔਸਤ ${rating}${onSource}।`
        : `ਔਸਤ ${rating}${onSource}।`,
      readMore: "ਗੁਆਂਢੀਆਂ ਦੀਆਂ ਹੋਰ ਗੱਲਾਂ ਪੜ੍ਹੋ",
      readOn: reviewSource ? `${reviewSource} ’ਤੇ ਪੜ੍ਹੋ` : "ਔਨਲਾਈਨ ਪੜ੍ਹੋ",
    },
    cta: {
      card: {
        title: "ਕੁਝ ਠੀਕ ਨਹੀਂ ਚੱਲ ਰਿਹਾ?",
        body: "ਸਾਨੂੰ ਫ਼ੋਨ ਕਰੋ, ਅਸੀਂ ਤੁਹਾਡੇ ਲਈ ਢੁਕਵਾਂ ਸਮਾਂ ਲੱਭਾਂਗੇ।",
        bodyWithName: "ਸਾਨੂੰ ਫ਼ੋਨ ਕਰੋ। {name} ਤੁਹਾਡੇ ਲਈ ਢੁਕਵਾਂ ਸਮਾਂ ਲੱਭਣਗੇ।",
      },
      band: {
        title: "ਅਸੀਂ ਬਿਲਕੁਲ ਨੇੜੇ ਹੀ ਹਾਂ।",
        body: "ਫ਼ੋਨ ਕਰੋ, ਪਰਿਵਾਰ ਦਾ ਕੋਈ ਜੀਅ ਚੁੱਕੇਗਾ।",
      },
    },
    specials: {
      seeAll: "ਇਸ ਮਹੀਨੇ ਦੀਆਂ ਛੋਟਾਂ ਵੇਖੋ",
      title: "ਗੁਆਂਢੀਆਂ ਲਈ ਛੋਟਾਂ",
      intro: "ਫ਼ੋਨ ਕਰਦੇ ਸਮੇਂ ਛੋਟ ਦਾ ਜ਼ਿਕਰ ਕਰੋ। ਹਰ ਮੁਲਾਕਾਤ ’ਤੇ ਇੱਕ।",
      expires: "ਆਖ਼ਰੀ ਤਾਰੀਖ਼:",
      claim: "ਛੋਟ ਲੈਣ ਲਈ ਫ਼ੋਨ ਕਰੋ",
      promo: "{amount} {title}।",
    },
    areas: {
      title: city ? `${city} ਦੇ ਆਲੇ-ਦੁਆਲੇ` : "ਅਸੀਂ ਕਿੱਥੇ ਕੰਮ ਕਰਦੇ ਹਾਂ",
      intro:
        "ਤੁਹਾਡਾ ਸ਼ਹਿਰ ਨਹੀਂ ਦਿਸਦਾ? ਫਿਰ ਵੀ ਫ਼ੋਨ ਕਰੋ। ਜੇ ਅਸੀਂ ਪਹੁੰਚ ਸਕੇ, ਤਾਂ ਜ਼ਰੂਰ ਆਵਾਂਗੇ।",
      mapTitle: `${name} ਦੇ ਕੰਮ ਵਾਲੇ ਇਲਾਕਿਆਂ ਦਾ ਨਕਸ਼ਾ`,
      postalCodesCovered: "ਜਿਨ੍ਹਾਂ ਡਾਕ ਕੋਡਾਂ ਵਿੱਚ ਅਸੀਂ ਆਉਂਦੇ ਹਾਂ:",
    },
    contact: {
      callOrText: "ਫ਼ੋਨ ਜਾਂ ਮੈਸੇਜ ਕਰੋ",
      hours: "ਅਸੀਂ ਕਦੋਂ ਖੁੱਲ੍ਹੇ ਹੁੰਦੇ ਹਾਂ",
      visit: "ਸਾਡੇ ਕੋਲ ਆਓ",
      mapTitle: `${name} ਤੱਕ ਦਾ ਨਕਸ਼ਾ`,
    },
    faq: {
      title: "ਲੋਕ ਸਾਨੂੰ ਕੀ ਪੁੱਛਦੇ ਹਨ",
      all: "ਸਾਰੇ ਸਵਾਲ ਵੇਖੋ",
    },
    contactLinks: {
      call: "ਫ਼ੋਨ ਕਰੋ",
      text: "ਸਾਨੂੰ ਮੈਸੇਜ ਭੇਜੋ",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "ਈਮੇਲ ਕਰੋ",
      whatsappMessage: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਘਰ ਦੀ ਮੁਰੰਮਤ ਬਾਰੇ ਪੁੱਛਣਾ ਸੀ।",
    },
    footer: {
      thanks: years
        ? `ਇਹਨਾਂ ${years} ਸਾਲਾਂ ਵਿੱਚ ਸਾਡੇ ’ਤੇ ਭਰੋਸਾ ਕਰਨ ਲਈ ਧੰਨਵਾਦ।`
        : "ਆਉਣ ਲਈ ਧੰਨਵਾਦ।",
      aroundHere: "ਅਸੀਂ ਕਿੱਥੇ ਕੰਮ ਕਰਦੇ ਹਾਂ",
      allAreas: "ਸਾਰੇ ਸ਼ਹਿਰ",
      findUs: "ਸਾਨੂੰ ਲੱਭੋ",
      rights: "ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।",
      privacy: "ਨਿੱਜਤਾ",
      sitemap: "ਸਾਈਟਮੈਪ",
    },
    form: {
      name: "ਤੁਹਾਡਾ ਨਾਮ",
      phone: "ਫ਼ੋਨ",
      email: "ਈਮੇਲ",
      address: "ਗਲੀ ਦਾ ਪਤਾ",
      postalCode: "ਡਾਕ ਕੋਡ",
      service: "ਅਸੀਂ ਕਿਸ ਚੀਜ਼ ਵਿੱਚ ਮਦਦ ਕਰੀਏ?",
      somethingElse: "ਕੁਝ ਹੋਰ",
      date: "ਤੁਹਾਡੇ ਲਈ ਢੁਕਵਾਂ ਦਿਨ",
      window: {
        label: "ਦਿਨ ਦਾ ਸਮਾਂ",
        any: "ਕਿਸੇ ਵੀ ਸਮੇਂ",
        morning: "ਸਵੇਰ (8–12)",
        afternoon: "ਦੁਪਹਿਰ (12–4)",
        evening: "ਸ਼ਾਮ (4–7)",
      },
      details: "ਸਾਨੂੰ ਦੱਸੋ ਕੀ ਹੋ ਰਿਹਾ ਹੈ",
      smsConsent:
        "ਮੁਲਾਕਾਤ ਪੱਕੀ ਕਰਨ ਲਈ ਅਤੇ ਜਦੋਂ ਅਸੀਂ ਰਸਤੇ ਵਿੱਚ ਹੋਈਏ, ਮੈਨੂੰ ਮੈਸੇਜ ਕਰੋ।",
      callback: `ਅਸੀਂ ਕੰਮ ਦੇ ਘੰਟਿਆਂ ਦੌਰਾਨ ਉਸੇ ਦਿਨ ਤੁਹਾਨੂੰ ਵਾਪਸ ਫ਼ੋਨ ਕਰਾਂਗੇ। ਜੇ ਕੋਈ ਜ਼ਰੂਰੀ ਗੱਲ ਹੈ, ਤਾਂ ${phone} ’ਤੇ ਫ਼ੋਨ ਕਰੋ।`,
      notification: {
        subject: `${name} ਵੈੱਬਸਾਈਟ ਤੋਂ ਨਵੀਂ ਮੁਲਾਕਾਤ ਦੀ ਬੇਨਤੀ`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
