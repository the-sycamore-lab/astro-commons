import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Punjabi wording (Gurmukhi script), addressing the visitor respectfully as
 * ਤੁਸੀਂ, in the first person of the one person who runs the business.
 */
export async function pa(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    rating,
    reviewCount,
    reviewSource,
    ownerFirstName,
    hourly,
    years,
    founded,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "ਸੇਵਾਵਾਂ ਅਤੇ ਰੇਟ",
        specials: "ਖ਼ਾਸ ਪੇਸ਼ਕਸ਼ਾਂ",
        serviceAreas: "ਮੈਂ ਕਿੱਥੇ ਕੰਮ ਕਰਦਾ ਹਾਂ",
        reviews: "ਰਿਵਿਊ",
        about: "ਮੇਰੇ ਬਾਰੇ",
        faq: "ਸਵਾਲ-ਜਵਾਬ",
        contact: "ਸੰਪਰਕ",
        home: "ਮੁੱਖ ਪੰਨਾ",
        works: "ਕੀਤੇ ਕੰਮ",
        blog: "ਨੋਟਬੁੱਕ",
      },
      main: "ਮੁੱਖ",
      footer: "ਫੁੱਟਰ",
      breadcrumb: "ਤੁਸੀਂ ਇੱਥੇ ਹੋ",
      language: "ਭਾਸ਼ਾ",
    },
    skipToContent: "ਸਮੱਗਰੀ ’ਤੇ ਜਾਓ",
    menu: "ਮੀਨੂ",
    logoHome: `${name} ਮੁੱਖ ਪੰਨਾ`,
    callPhone: `${phone} ’ਤੇ ਕਾਲ ਕਰੋ`,
    bookOnline: "ਔਨਲਾਈਨ ਬੁੱਕ ਕਰੋ",
    requestService: "ਕੰਮ ਦੀ ਪਰਚੀ ਭੇਜੋ",
    switchToDark: "ਡਾਰਕ ਮੋਡ ’ਤੇ ਜਾਓ",
    switchToLight: "ਲਾਈਟ ਮੋਡ ’ਤੇ ਜਾਓ",
    photoPlaceholder: "ਫੋਟੋ:",
    starsLabel: "ਸਟਾਰ (5 ਵਿੱਚੋਂ)",
    ratedValue: `ਰੇਟਿੰਗ ${rating}`,
    fromReviews: `(${reviewCount} ਰਿਵਿਊ)`,
    onSource: `${reviewSource} ’ਤੇ`,
    header: {
      callOrText: "ਕਾਲ ਜਾਂ ਮੈਸੇਜ ਕਰੋ",
    },
    stamp: {
      licensed: "ਲਾਇਸੈਂਸਸ਼ੁਦਾ ਅਤੇ ਬੀਮਾਸ਼ੁਦਾ",
    },
    credentials: {
      title: "ਪਹਿਲਾਂ ਮੇਰੀ ਜਾਂਚ ਕਰੋ",
      intro:
        "ਕਿਸੇ ਨੂੰ ਘਰ ਅੰਦਰ ਆਉਣ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਉਸ ਬਾਰੇ ਪਤਾ ਕਰੋ। ਜੋ ਕੁਝ ਮੈਂ ਦਿਖਾ ਸਕਦਾ ਹਾਂ ਉਹ ਸਭ ਇੱਥੇ ਹੈ, ਜਾਂਚਣ ਲਈ ਲਿੰਕਾਂ ਸਮੇਤ।",
      sheet: "ਦਰਜ ਯੋਗਤਾਵਾਂ",
      ratings: "ਰੇਟਿੰਗਾਂ",
      reviews: "ਰਿਵਿਊ",
      license: "ਲਾਇਸੈਂਸ ਨੰ.",
      insured: "ਬੀਮਾ",
      bond: "ਬਾਂਡ",
      bonded: "ਬਾਂਡਡ",
      inBusiness: "ਕੰਮ ਵਿੱਚ",
      years: years ? `${years} ਸਾਲ, ${founded} ਤੋਂ` : "",
      certifications: "ਸਰਟੀਫ਼ਿਕੇਸ਼ਨ",
      affiliations: "ਮੈਂਬਰ",
      guarantees: "ਗਰੰਟੀ",
    },
    hero: {
      ticket: {
        title: "ਤੁਹਾਡੀ ਲਿਸਟ ਦੇ ਛੋਟੇ ਕੰਮ, ਸਹੀ ਢੰਗ ਨਾਲ।",
        intro:
          "ਮੁਰੰਮਤ, ਫਿਟਿੰਗਾਂ, ਪੈਚ ਅਤੇ ਫਰਨੀਚਰ ਜੋੜਨਾ। ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਨੂੰ ਰੇਟ ਦੱਸਦਾ ਹਾਂ, ਅਤੇ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਸਫ਼ਾਈ ਕਰਦਾ ਹਾਂ।",
        orTicket: "ਜਾਂ ਕੰਮ ਦੀ ਪਰਚੀ ਭਰੋ",
      },
      rates: {
        title: "ਵਾਜਬ ਰੇਟ, ਕੰਮ ਤੋਂ ਪਹਿਲਾਂ ਲਿਖਤੀ।",
        intro:
          "ਕੋਈ ਅਚਾਨਕ ਬਿੱਲ ਨਹੀਂ। ਆਮ ਕੰਮਾਂ ਲਈ ਪੱਕਾ ਰੇਟ, ਬਾਕੀ ਸਭ ਲਈ ਘੰਟੇ ਦਾ ਰੇਟ, ਅਤੇ ਕਿਹੜਾ ਲੱਗੇਗਾ ਇਹ ਮੈਂ ਫ਼ੋਨ ’ਤੇ ਦੱਸ ਦਿੰਦਾ ਹਾਂ।",
        card: "ਰੇਟ ਕਾਰਡ",
        jobs: "ਆਮ ਕੰਮ",
      },
    },
    owner: {
      portrait: "ਤਸਵੀਰ:",
      portraitBrief:
        "ਮਾਲਕ ਕੰਮ ਵਾਲੇ ਕੱਪੜਿਆਂ ਵਿੱਚ, ਇੱਕ ਗਾਹਕ ਦੇ ਘਰ ਦੇ ਦਰਵਾਜ਼ੇ ਅੱਗੇ",
      credentials: "ਰਜਿਸਟਰਡ, ਬੀਮਾਸ਼ੁਦਾ ਅਤੇ ਸਰਟੀਫਾਈਡ",
    },
    rates: {
      title: "ਰੇਟ ਅਤੇ ਸ਼ਰਤਾਂ",
      intro: "ਹਰ ਗਾਹਕ ਲਈ ਇੱਕੋ ਜਿਹੇ। ਜੋ ਇੱਥੇ ਨਹੀਂ ਲਿਖਿਆ, ਉਹ ਮੈਨੂੰ ਪੁੱਛ ਲਵੋ।",
      hourly: "ਘੰਟੇ ਦਾ ਰੇਟ",
      minimum: "ਘੱਟੋ-ਘੱਟ ਚਾਰਜ",
      tripFee: "ਆਉਣ-ਜਾਣ ਦਾ ਖ਼ਰਚਾ",
      notes: "ਬਾਰੀਕ ਸ਼ਰਤਾਂ",
    },
    notOffered: {
      title: "ਜੋ ਮੈਂ ਨਹੀਂ ਕਰਦਾ",
      intro:
        "ਕੁਝ ਕੰਮਾਂ ਲਈ ਲਾਇਸੈਂਸ ਵਾਲਾ ਮਾਹਰ ਜਾਂ ਵੱਡੀ ਟੀਮ ਚਾਹੀਦੀ ਹੈ। ਮੈਂ ਦੱਸ ਦਿਆਂਗਾ ਕਿ ਕਿਸ ਨੂੰ ਬੁਲਾਉਣਾ ਹੈ।",
    },
    services: {
      title: "ਰੇਟ ਲਿਸਟ",
      seeAll: "ਪੂਰੀ ਰੇਟ ਲਿਸਟ ਵੇਖੋ",
      quote: "ਪੁੱਛੋ",
      unlisted: hourly
        ? `ਲਿਸਟ ਵਿੱਚ ਨਹੀਂ? ਜ਼ਿਆਦਾਤਰ ਛੋਟੇ ਕੰਮ ${hourly} ਦੇ ਹਿਸਾਬ ਨਾਲ ਲੱਗਦੇ ਹਨ।`
        : "ਲਿਸਟ ਵਿੱਚ ਨਹੀਂ? ਮੈਨੂੰ ਪੁੱਛੋ। ਜ਼ਿਆਦਾਤਰ ਛੋਟੇ ਕੰਮ ਮੈਂ ਕਰ ਦਿੰਦਾ ਹਾਂ।",
      detail: {
        includes: "ਰੇਟ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ",
        related: "ਮਿਲਦੇ-ਜੁਲਦੇ ਕੰਮ",
        price: "ਪੱਕਾ ਰੇਟ",
        book: "ਇਸ ਕੰਮ ਲਈ ਪਰਚੀ",
        photoBrief: "ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ",
      },
    },
    works: {
      title: "ਪੂਰੇ ਕੀਤੇ ਕੰਮ",
      intro: "ਕੁਝ ਕੰਮ ਜੋ ਮੈਂ ਹਾਲ ਹੀ ਵਿੱਚ ਪੂਰੇ ਕੀਤੇ, ਉਸ ਦਿਨ ਦੀਆਂ ਫ਼ੋਟੋਆਂ ਸਮੇਤ।",
      seeAll: "ਮੇਰੇ ਸਾਰੇ ਕੀਤੇ ਕੰਮ ਵੇਖੋ",
      readStory: "ਪੂਰੀ ਪਰਚੀ ਪੜ੍ਹੋ",
      serviceTitle: "ਇਸ ਵਰਗੇ ਕੰਮ ਜੋ ਮੈਂ ਕੀਤੇ",
      areaTitle: "ਨੇੜੇ ਮੇਰੇ ਕੀਤੇ ਕੰਮ",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    blog: {
      title: "ਮੇਰੀ ਨੋਟਬੁੱਕ ਵਿੱਚੋਂ",
      intro: "ਕੰਮ ਦੌਰਾਨ ਸਿੱਖੀਆਂ ਗੱਲਾਂ ਅਤੇ ਸਲਾਹਾਂ, ਕੰਮਾਂ ਦੇ ਵਿਚਕਾਰ ਲਿਖੀਆਂ।",
      seeAll: "ਪੂਰੀ ਨੋਟਬੁੱਕ ਵੇਖੋ",
      readMore: "ਨੋਟ ਪੜ੍ਹੋ",
      by: "ਲੇਖਕ: {author}",
      more: "ਮੇਰੀ ਨੋਟਬੁੱਕ ਵਿੱਚੋਂ ਹੋਰ",
    },
    reviews: {
      leave: "ਮੈਨੂੰ ਰਿਵਿਊ ਦਿਓ",
      punchList: {
        title: "ਗਾਹਕਾਂ ਵੱਲੋਂ ਪਾਸ ਕੀਤਾ",
      },
      indexCards: {
        title: "ਉਨ੍ਹਾਂ ਦੇ ਆਪਣੇ ਸ਼ਬਦਾਂ ਵਿੱਚ",
      },
      readMore: "ਹੋਰ ਰਿਵਿਊ ਪੜ੍ਹੋ",
      date: "ਸਰੋਤ:",
    },
    specials: {
      seeAll: "ਖ਼ਾਸ ਪੇਸ਼ਕਸ਼ਾਂ ਵੇਖੋ",
      title: "ਖ਼ਾਸ ਪੇਸ਼ਕਸ਼ਾਂ",
      intro:
        "ਕਾਲ ਕਰਦੇ ਸਮੇਂ ਜਾਂ ਪਰਚੀ ਭੇਜਦੇ ਸਮੇਂ ਪੇਸ਼ਕਸ਼ ਦਾ ਜ਼ਿਕਰ ਕਰੋ। ਇੱਕ ਫੇਰੀ ’ਤੇ ਇੱਕ।",
      expires: "ਆਖ਼ਰੀ ਤਾਰੀਖ਼:",
      claim: "ਫ਼ੋਨ ’ਤੇ ਲਵੋ",
    },
    cta: {
      stamp: {
        title: "ਕੰਮਾਂ ਦੀ ਲਿਸਟ ਹੈ? ਭੇਜ ਦਿਓ।",
        intro:
          "ਕੰਮਾਂ ਦੇ ਵਿਚਕਾਰ ਮੈਨੂੰ ਕਾਲ ਜਾਂ ਮੈਸੇਜ ਕਰੋ, ਜਾਂ ਜੋ ਠੀਕ ਕਰਨਾ ਹੈ ਉਸਦੀ ਫੋਟੋ ਭੇਜੋ। ਮੈਂ ਉਸੇ ਦਿਨ ਜਵਾਬ ਦਿੰਦਾ ਹਾਂ।",
      },
      tearOff: {
        title: "ਛੋਟੇ ਕੰਮਾਂ ਦਾ ਮਾਹਰ।",
        intro:
          "ਅੜਦੇ ਦਰਵਾਜ਼ੇ, ਕੰਧ ਵਿੱਚ ਮੋਰੇ, ਟੰਗਣ ਵਾਲੀਆਂ ਸ਼ੈਲਫ਼ਾਂ, ਜੋੜਨ ਵਾਲਾ ਫਰਨੀਚਰ। ਨੰਬਰ ਲੈ ਜਾਓ।",
        tab: ownerFirstName ? `${ownerFirstName} ${phone}` : phone,
      },
    },
    areas: {
      title: city
        ? `${city} ਦੇ ਆਲੇ-ਦੁਆਲੇ ਮੈਂ ਕਿੱਥੇ ਕੰਮ ਕਰਦਾ ਹਾਂ`
        : "ਮੈਂ ਕਿੱਥੇ ਕੰਮ ਕਰਦਾ ਹਾਂ",
      intro:
        "ਜੇ ਤੁਹਾਡੀ ਗਲੀ ਲਿਸਟ ਵਿੱਚ ਨਹੀਂ, ਫਿਰ ਵੀ ਕਾਲ ਕਰੋ। ਵੱਡੀ ਲਿਸਟ ਲਈ ਮੈਂ ਥੋੜ੍ਹਾ ਦੂਰ ਵੀ ਚਲਾ ਜਾਂਦਾ ਹਾਂ।",
      base: "ਮੇਰਾ ਟਿਕਾਣਾ",
      mapTitle: `${name} ਦੇ ਸੇਵਾ ਖੇਤਰ ਦਾ ਨਕਸ਼ਾ`,
      postalCodesCovered: "ਡਾਕ ਕੋਡ:",
    },
    contact: {
      sendText: "ਮੈਸੇਜ ਭੇਜੋ",
      pickUp:
        "ਮੈਂ ਅਕਸਰ ਕਿਸੇ ਕੰਮ ’ਤੇ ਹੁੰਦਾ ਹਾਂ, ਇਸ ਲਈ ਸ਼ਾਇਦ ਫ਼ੋਨ ਨਾ ਚੁੱਕ ਸਕਾਂ। ਮੈਸੇਜ ਛੱਡ ਦਿਓ, ਮੈਂ ਉਸੇ ਦਿਨ ਵਾਪਸ ਕਾਲ ਕਰਾਂਗਾ।",
      email: "ਈਮੇਲ",
      calendar: "ਮੇਰਾ ਕੈਲੰਡਰ",
      hours: "ਕੰਮ ਦੇ ਘੰਟੇ",
      based: "ਟਿਕਾਣਾ",
      mapTitle: `${name} ਕਿੱਥੇ ਕੰਮ ਕਰਦਾ ਹੈ, ਇਸਦਾ ਨਕਸ਼ਾ`,
      message: "ਜਾਂ ਮੈਨੂੰ ਮੈਸੇਜ ਕਰੋ",
    },
    contactLinks: {
      call: "ਕਾਲ ਕਰੋ",
      text: "ਮੈਸੇਜ ਭੇਜੋ",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "ਈਮੇਲ ਕਰੋ",
      whatsappMessage: ownerFirstName
        ? `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${ownerFirstName} ਜੀ, ਮੇਰੇ ਕੋਲ ਤੁਹਾਡੇ ਲਈ ਇੱਕ ਕੰਮ ਹੈ: `
        : "ਸਤ ਸ੍ਰੀ ਅਕਾਲ ਜੀ, ਮੇਰੇ ਕੋਲ ਤੁਹਾਡੇ ਲਈ ਇੱਕ ਕੰਮ ਹੈ: ",
    },
    faq: {
      title: "ਲੋਕ ਮੈਨੂੰ ਕੀ ਪੁੱਛਦੇ ਹਨ",
      all: "ਸਾਰੇ ਸਵਾਲ",
    },
    guarantees: {
      title: "ਮੇਰੀਆਂ ਸ਼ਰਤਾਂ, ਸਿੱਧੀ ਭਾਸ਼ਾ ਵਿੱਚ",
      intro:
        "ਜੇ ਮੈਂ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਪੂਰੀ ਨਾ ਕਰਾਂ, ਮੈਨੂੰ ਦੱਸੋ, ਮੈਂ ਠੀਕ ਕਰ ਦਿਆਂਗਾ।",
    },
    process: {
      title: "ਕੰਮ ਕਿਵੇਂ ਹੁੰਦਾ ਹੈ",
      steps: [
        {
          title: "ਤੁਸੀਂ ਪਰਚੀ ਭੇਜਦੇ ਹੋ",
          body: "ਕਾਲ ਕਰੋ, ਮੈਸੇਜ ਕਰੋ ਜਾਂ ਫਾਰਮ ਭਰੋ। ਸਮੱਸਿਆ ਦੀ ਫੋਟੋ ਨਾਲ ਮੈਂ ਸਹੀ ਪੁਰਜ਼ੇ ਲਿਆ ਸਕਦਾ ਹਾਂ।",
        },
        {
          title: "ਮੈਂ ਵਾਪਸ ਕਾਲ ਕਰਦਾ ਹਾਂ",
          body: "ਉਸੇ ਦਿਨ, ਰੇਟ ਜਾਂ ਅੰਦਾਜ਼ੇ ਨਾਲ, ਅਤੇ ਮੇਰੇ ਕੈਲੰਡਰ ਦੇ ਪਹਿਲੇ ਖ਼ਾਲੀ ਦਿਨ ਨਾਲ।",
        },
        {
          title: "ਮੈਂ ਕੰਮ ਕਰਦਾ ਹਾਂ",
          body: "ਸਮੇਂ ਸਿਰ, ਫ਼ਰਸ਼ ’ਤੇ ਕੱਪੜਾ ਵਿਛਾ ਕੇ। ਜੇ ਕੁਝ ਬਦਲਦਾ ਹੈ, ਅੱਗੇ ਵਧਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਨੂੰ ਦੱਸਦਾ ਹਾਂ।",
        },
        {
          title: "ਅਸੀਂ ਮਿਲ ਕੇ ਵੇਖਦੇ ਹਾਂ",
          body: "ਮੇਰੇ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਸੀਂ ਕੰਮ ਚੈੱਕ ਕਰਦੇ ਹੋ। ਗੰਦ ਅਤੇ ਪੁਰਾਣੇ ਪੁਰਜ਼ੇ ਮੈਂ ਨਾਲ ਲੈ ਜਾਂਦਾ ਹਾਂ।",
        },
      ],
    },
    form: {
      title: "ਕੰਮ ਦੀ ਪਰਚੀ",
      name: "ਤੁਹਾਡਾ ਨਾਮ",
      phone: "ਫ਼ੋਨ",
      email: "ਈਮੇਲ",
      address: "ਪਤਾ",
      postalCode: "ਡਾਕ ਕੋਡ",
      service: "ਕੀ ਕੰਮ ਕਰਨਾ ਹੈ",
      choose: "ਕੰਮ ਚੁਣੋ",
      list: "ਛੋਟੇ ਕੰਮਾਂ ਦੀ ਲਿਸਟ",
      somethingElse: "ਕੁਝ ਹੋਰ",
      date: "ਤੁਹਾਡੇ ਲਈ ਠੀਕ ਦਿਨ",
      window: {
        label: "ਦਿਨ ਦਾ ਸਮਾਂ",
        any: "ਕਿਸੇ ਵੀ ਸਮੇਂ",
        morning: "ਸਵੇਰੇ",
        afternoon: "ਦੁਪਹਿਰ ਤੋਂ ਬਾਅਦ",
      },
      details: "ਕੰਮ ਬਾਰੇ ਦੱਸੋ",
      smsConsent:
        "ਦਿਨ ਪੱਕਾ ਕਰਨ ਲਈ ਅਤੇ ਜਦੋਂ ਮੈਂ ਰਸਤੇ ਵਿੱਚ ਹੋਵਾਂ, ਮੈਨੂੰ ਮੈਸੇਜ ਕਰੋ।",
      submit: "ਪਰਚੀ ਭੇਜੋ",
      callback: `ਮੈਂ ਉਸੇ ਦਿਨ ਵਾਪਸ ਕਾਲ ਕਰਦਾ ਹਾਂ। ਜਲਦੀ ਚਾਹੀਦਾ? ${phone} ’ਤੇ ਕਾਲ ਕਰੋ।`,
      notification: {
        subject: `ਕੰਮ ਦੀ ਨਵੀਂ ਪਰਚੀ – ${name} ਵੈੱਬਸਾਈਟ`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
    footer: {
      keep: "ਇਹ ਹਿੱਸਾ ਰੱਖ ਲਵੋ।",
      work: "ਮੇਰੇ ਕੰਮ",
      area: "ਮੈਂ ਕਿੱਥੇ ਕੰਮ ਕਰਦਾ ਹਾਂ",
      credentials: "ਯੋਗਤਾਵਾਂ",
      allAreas: "ਸਾਰੇ ਇਲਾਕੇ",
      rights: "ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।",
      privacy: "ਪਰਦੇਦਾਰੀ",
      sitemap: "ਸਾਈਟ ਦਾ ਨਕਸ਼ਾ",
    },
  };
}
