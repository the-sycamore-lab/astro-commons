import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Punjabi wording in Gurmukhi, addressing the visitor respectfully as ਤੁਸੀਂ. */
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
    affiliations,
    membershipName,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "ਸੇਵਾਵਾਂ",
        specials: "ਖ਼ਾਸ ਪੇਸ਼ਕਸ਼ਾਂ",
        serviceAreas: "ਸੇਵਾ ਖੇਤਰ",
        reviews: "ਸਮੀਖਿਆਵਾਂ",
        about: "ਸਾਡੇ ਬਾਰੇ",
        faq: "ਸਵਾਲ-ਜਵਾਬ",
        contact: "ਸੰਪਰਕ",
        home: "ਮੁੱਖ ਪੰਨਾ",
        works: "ਸਾਡਾ ਕੰਮ",
        blog: "ਬਲੌਗ",
      },
      main: "ਮੁੱਖ",
      footer: "ਫੁੱਟਰ",
      breadcrumb: "ਬ੍ਰੈੱਡਕ੍ਰੰਬ",
      language: "ਭਾਸ਼ਾ",
    },
    skipToContent: "ਮੁੱਖ ਸਮੱਗਰੀ ’ਤੇ ਜਾਓ",
    menu: "ਮੀਨੂ",
    logoHome: `${name} ਮੁੱਖ ਪੰਨਾ`,
    callPhone: `${phone} ’ਤੇ ਕਾਲ ਕਰੋ`,
    bookOnline: "ਆਨਲਾਈਨ ਬੁੱਕ ਕਰੋ",
    requestService: "ਸੇਵਾ ਲਈ ਬੇਨਤੀ ਕਰੋ",
    reviews: {
      leave: "ਸਾਡੇ ਲਈ ਸਮੀਖਿਆ ਲਿਖੋ",
      grid: {
        title: "ਗੁਆਂਢੀ ਕੀ ਕਹਿੰਦੇ ਹਨ",
      },
      spotlight: {
        title: "ਜਿਨ੍ਹਾਂ ਲਈ ਅਸੀਂ ਕੰਮ ਕੀਤਾ, ਉਨ੍ਹਾਂ ਦੀ ਰੇਟਿੰਗ",
      },
      readMore: "ਹੋਰ ਸਮੀਖਿਆਵਾਂ ਪੜ੍ਹੋ",
      readOn: `ਇਹ ${reviewSource || "Google"} ’ਤੇ ਪੜ੍ਹੋ`,
      date: "· ਸਰੋਤ:",
    },
    switchToDark: "ਡਾਰਕ ਮੋਡ ’ਤੇ ਜਾਓ",
    switchToLight: "ਲਾਈਟ ਮੋਡ ’ਤੇ ਜਾਓ",
    photoPlaceholder: "ਫ਼ੋਟੋ:",
    starsLabel: "ਸਿਤਾਰੇ (5 ਵਿੱਚੋਂ)",
    specials: {
      seeAll: "ਸਾਰੀਆਂ ਪੇਸ਼ਕਸ਼ਾਂ ਵੇਖੋ",
      title: "ਮੌਜੂਦਾ ਪੇਸ਼ਕਸ਼ਾਂ",
      intro:
        "ਕਾਲ ਜਾਂ ਬੁੱਕ ਕਰਦੇ ਸਮੇਂ ਪੇਸ਼ਕਸ਼ ਦਾ ਜ਼ਿਕਰ ਕਰੋ। ਹਰ ਫੇਰੀ ’ਤੇ ਇੱਕ ਪੇਸ਼ਕਸ਼।",
      expires: "ਆਖ਼ਰੀ ਤਾਰੀਖ਼:",
      claim: "ਫ਼ੋਨ ਕਰਕੇ ਲਓ",
    },
    footer: {
      years: `${years} ਸਾਲ`,
      facts: "ਇੱਕੋ ਫ਼ੋਨ ਨੰਬਰ।",
      allAreas: "ਸਾਰੇ ਖੇਤਰ",
      getInTouch: "ਸੰਪਰਕ ਕਰੋ",
      rights: "ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।",
      privacy: "ਪਰਦੇਦਾਰੀ",
      sitemap: "ਸਾਈਟਮੈਪ",
    },
    ratedValue: `ਰੇਟਿੰਗ ${rating}`,
    ratingAverage: `ਔਸਤ ${rating}`,
    byNeighbors: `${reviewCount} ਗੁਆਂਢੀਆਂ ਵੱਲੋਂ`,
    fromReviews: `${reviewCount} ਸਮੀਖਿਆਵਾਂ ਵਿੱਚੋਂ`,
    reviewCount: `${reviewCount} ਸਮੀਖਿਆਵਾਂ`,
    onSource: `${reviewSource} ’ਤੇ`,
    yearsServingCity: `${years} ਸਾਲਾਂ ਤੋਂ ${city} ਦੇ ਪਰਿਵਾਰਾਂ ਦੀ ਸੇਵਾ ਵਿੱਚ`,
    yearsInCity: `${city} ਵਿੱਚ ${years} ਸਾਲ`,
    yearsInBusiness: `ਕਾਰੋਬਾਰ ਵਿੱਚ ${years} ਸਾਲ`,
    licensedEmployees: "ਲਾਇਸੈਂਸਸ਼ੁਦਾ, ਪਿਛੋਕੜ-ਜਾਂਚ ਕੀਤੇ ਮੁਲਾਜ਼ਮ",
    open247: "24/7 ਖੁੱਲ੍ਹਾ",
    sameDayService: "ਉਸੇ ਦਿਨ ਸੇਵਾ",
    priceAgreed: "ਕੰਮ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਕੀਮਤ ਤੈਅ",
    hero: {
      form: {
        title: "ਸਹੀ ਕੰਮ, ਪਹਿਲਾਂ ਦੱਸੀ ਕੀਮਤ, ਅੱਜ ਹੀ ਪੂਰਾ।",
        requestTitle: "ਫੇਰੀ ਲਈ ਬੇਨਤੀ ਕਰੋ",
      },
      livery: {
        title:
          "ਕੁਝ ਖ਼ਰਾਬ ਹੋ ਗਿਆ? ਲਾਇਸੈਂਸਸ਼ੁਦਾ ਮਾਹਿਰ ਅੱਜ ਹੀ ਤੁਹਾਡੇ ਦਰਵਾਜ਼ੇ ’ਤੇ ਪਹੁੰਚ ਸਕਦਾ ਹੈ।",
      },
      picker: {
        title: "ਸਾਨੂੰ ਦੱਸੋ ਕੀ ਖ਼ਰਾਬ ਹੈ। ਅਸੀਂ ਸਹੀ ਬੰਦਾ ਭੇਜਾਂਗੇ।",
        question: "ਤੁਹਾਨੂੰ ਕਿਸ ਕੰਮ ਵਿੱਚ ਮਦਦ ਚਾਹੀਦੀ ਹੈ?",
        postalCode: "ਡਾਕ ਕੋਡ",
        next: "ਅੱਗੇ",
        ratherTalk: "ਗੱਲ ਕਰਨੀ ਚਾਹੁੰਦੇ ਹੋ?",
        photoAlt: `ਗਾਹਕ ਦੇ ਦਰਵਾਜ਼ੇ ’ਤੇ ${name} ਦਾ ਟੈਕਨੀਸ਼ੀਅਨ`,
        photoBrief: "ਵਰਦੀ ਵਿੱਚ ਟੈਕਨੀਸ਼ੀਅਨ ਗਾਹਕ ਦੇ ਦਰਵਾਜ਼ੇ ’ਤੇ, ਪਿੱਛੇ ਵੈਨ",
      },
    },
    trust: {
      credentials: "ਯੋਗਤਾਵਾਂ",
      since: `${founded} ਤੋਂ, ${years} ਸਾਲ`,
      stars: `${rating} ਸਿਤਾਰੇ`,
      bonded: "ਬਾਂਡਡ",
      reviews: "ਸਮੀਖਿਆਵਾਂ",
      ratings: "ਸਮੀਖਿਆ ਰੇਟਿੰਗਾਂ",
      certifications: "ਸਰਟੀਫਿਕੇਸ਼ਨ ਅਤੇ ਮੈਂਬਰਸ਼ਿਪ",
      guarantees: "ਸਾਡੀਆਂ ਗਾਰੰਟੀਆਂ",
    },
    ledger: {
      facts: "ਕੰਪਨੀ ਬਾਰੇ ਤੱਥ",
      founded: "ਸਥਾਪਨਾ ਦਾ ਸਾਲ",
      jobs: "ਪੂਰੇ ਕੀਤੇ ਕੰਮ",
      staff: "ਸਾਡੇ ਸਟਾਫ਼ ਵਿੱਚ",
      memberOf: `${affiliations} ਦੇ ਮੈਂਬਰ।`,
      familyOwned: `${years} ਸਾਲਾਂ ਤੋਂ ਪਰਿਵਾਰ ਦੀ ਮਲਕੀਅਤ।`,
    },
    cta: {
      emergency: {
        title: "ਕੁਝ ਜ਼ਰੂਰੀ ਹੈ? ਹੁਣੇ ਕਾਲ ਕਰੋ।",
        readyTitle: "ਜਦੋਂ ਤੁਸੀਂ ਤਿਆਰ, ਅਸੀਂ ਤਿਆਰ।",
        readyBody: "ਸੋਮਵਾਰ ਤੋਂ ਸ਼ਨੀਵਾਰ, ਉਸੇ ਦਿਨ ਦੀ ਮੁਲਾਕਾਤ।",
      },
      split: {
        emergencyTitle: "ਇਹ ਐਮਰਜੈਂਸੀ ਹੈ",
        waitTitle: "ਇੱਕ-ਦੋ ਦਿਨ ਉਡੀਕ ਹੋ ਸਕਦੀ ਹੈ",
        emergencyBody: "ਕੁਝ ਅਜਿਹਾ ਖ਼ਰਾਬ ਹੈ ਜੋ ਕੱਲ੍ਹ ਤੱਕ ਨਹੀਂ ਰੁਕ ਸਕਦਾ।",
        bookBody:
          "ਆਪਣੀ ਸਹੂਲਤ ਦਾ ਸਮਾਂ ਚੁਣੋ। ਅਸੀਂ ਟੈਕਸਟ ਰਾਹੀਂ ਪੁਸ਼ਟੀ ਕਰਾਂਗੇ ਅਤੇ ਪਹੁੰਚਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਡੇ ਟੈਕਨੀਸ਼ੀਅਨ ਦੀ ਫ਼ੋਟੋ ਭੇਜਾਂਗੇ।",
      },
    },
    services: {
      title: "ਅਸੀਂ ਕੀ ਠੀਕ ਕਰਦੇ ਹਾਂ",
      indexTitle: "ਸੇਵਾਵਾਂ",
      seeAll: "ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਵੇਖੋ",
      priceFrom: "ਸ਼ੁਰੂਆਤ",
      priceStartingAt: "ਸ਼ੁਰੂਆਤੀ ਕੀਮਤ",
      freeEstimate: "ਮੁਫ਼ਤ ਅੰਦਾਜ਼ਾ",
      detail: {
        signs: "ਨਿਸ਼ਾਨੀਆਂ ਕਿ ਤੁਹਾਨੂੰ ਇਸ ਦੀ ਲੋੜ ਹੈ",
        related: "ਸਬੰਧਿਤ ਸੇਵਾਵਾਂ",
        available247: "24/7 ਉਪਲਬਧ",
        book: "ਇਹ ਸੇਵਾ ਬੁੱਕ ਕਰੋ",
        photoBrief: "ਦਾ ਕੰਮ ਚੱਲਦਾ ਹੋਇਆ",
      },
      categoriesTitle: "ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ",
    },
    works: {
      title: "ਹਾਲੀਆ ਕੰਮ",
      intro: "ਕੁਝ ਕੰਮ ਜੋ ਅਸੀਂ ਹਾਲ ਹੀ ਵਿੱਚ ਪੂਰੇ ਕੀਤੇ, ਉਸ ਦਿਨ ਦੀਆਂ ਫ਼ੋਟੋਆਂ ਸਮੇਤ।",
      seeAll: "ਸਾਡਾ ਸਾਰਾ ਕੰਮ ਵੇਖੋ",
      readStory: "ਪੜ੍ਹੋ ਕਿ ਕਿਵੇਂ ਹੋਇਆ",
      serviceTitle: "ਇਸ ਵਰਗੇ ਕੰਮ",
      areaTitle: "ਨੇੜੇ ਦੇ ਹਾਲੀਆ ਕੰਮ",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    blog: {
      title: "ਬਲੌਗ ਤੋਂ",
      intro: "ਸਾਡੀ ਟੀਮ ਵੱਲੋਂ ਸਲਾਹ ਅਤੇ ਖ਼ਬਰਾਂ।",
      seeAll: "ਸਾਰੀਆਂ ਪੋਸਟਾਂ ਵੇਖੋ",
      readMore: "ਪੋਸਟ ਪੜ੍ਹੋ",
      by: "ਲੇਖਕ: {author}",
      more: "ਬਲੌਗ ਤੋਂ ਹੋਰ",
    },
    staff: "ਲਾਇਸੈਂਸਸ਼ੁਦਾ ਟੈਕਨੀਸ਼ੀਅਨ",
    areas: {
      title: city
        ? `${city} ਅਤੇ ਆਸ-ਪਾਸ ਦੇ ਇਲਾਕਿਆਂ ਵਿੱਚ ਸੇਵਾ`
        : "ਪੂਰੇ ਇਲਾਕੇ ਵਿੱਚ ਸੇਵਾ",
      intro:
        "ਤੁਹਾਡਾ ਸ਼ਹਿਰ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ? ਸਾਨੂੰ ਕਾਲ ਕਰੋ। ਜੇ ਅਸੀਂ ਇੱਕ ਘੰਟੇ ਵਿੱਚ ਪਹੁੰਚ ਸਕਦੇ ਹਾਂ, ਤਾਂ ਅਸੀਂ ਆਵਾਂਗੇ।",
      mapTitle: `${name} ਦੇ ਸੇਵਾ ਖੇਤਰ ਦਾ ਨਕਸ਼ਾ`,
      postalCodesCovered: "ਸ਼ਾਮਲ ਡਾਕ ਕੋਡ:",
    },
    contact: {
      callOrText: "ਕਾਲ ਜਾਂ ਟੈਕਸਟ ਕਰੋ",
      hours: "ਦਫ਼ਤਰ ਦਾ ਸਮਾਂ",
      shop: "ਦੁਕਾਨ",
      mapTitle: `${name} ਤੱਕ ਪਹੁੰਚਣ ਦਾ ਨਕਸ਼ਾ`,
    },
    contactLinks: {
      call: "ਸਾਨੂੰ ਕਾਲ ਕਰੋ",
      text: "ਟੈਕਸਟ ਭੇਜੋ",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "ਈਮੇਲ ਭੇਜੋ",
      whatsappMessage: `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${name}, ਮੈਨੂੰ ਸੇਵਾ ਚਾਹੀਦੀ ਹੈ।`,
    },
    faq: {
      title: "ਅਕਸਰ ਪੁੱਛੇ ਜਾਂਦੇ ਸਵਾਲ",
      all: "ਸਾਰੇ ਸਵਾਲ",
    },
    financing: {
      ask: "ਕਿਸ਼ਤਾਂ ਬਾਰੇ ਪੁੱਛੋ",
    },
    guarantees: {
      title: "ਸਾਡੇ ਵਾਅਦੇ, ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ",
      intro:
        "ਹਰ ਕੰਮ, ਹਰ ਟੈਕਨੀਸ਼ੀਅਨ। ਜੇ ਅਸੀਂ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵਾਅਦਾ ਨਾ ਨਿਭਾਈਏ, ਤਾਂ ਸਾਨੂੰ ਦੱਸੋ ਅਤੇ ਅਸੀਂ ਇਸ ਨੂੰ ਠੀਕ ਕਰਾਂਗੇ।",
      photoAlt:
        "ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਟੈਕਨੀਸ਼ੀਅਨ ਬਚਾਅ ਵਾਲੀ ਚਾਦਰ ਵਿਛਾਉਂਦਾ ਹੋਇਆ",
      photoBrief: "ਜੁੱਤੀਆਂ ’ਤੇ ਕਵਰ ਪਾਈ ਟੈਕਨੀਸ਼ੀਅਨ ਘਰ ਅੰਦਰ ਚਾਦਰ ਵਿਛਾਉਂਦਾ ਹੋਇਆ",
    },
    membership: {
      cancel: "ਕਦੇ ਵੀ ਰੱਦ ਕਰੋ।",
      join: `${membershipName} ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ`,
      body: "ਛੋਟੀਆਂ ਸਮੱਸਿਆਵਾਂ ਨੂੰ ਵੱਡੀ ਮੁਰੰਮਤ ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ ਫੜੋ। ਸਾਲ ਵਿੱਚ ਇੱਕ ਫੇਰੀ, ਅਤੇ ਜਦੋਂ ਵੀ ਕੁਝ ਖ਼ਰਾਬ ਹੋਵੇ, ਤੁਹਾਨੂੰ ਕਤਾਰ ਵਿੱਚ ਉਡੀਕ ਨਹੀਂ ਕਰਨੀ ਪੈਂਦੀ।",
    },
    process: {
      title: "ਸੇਵਾ ਕਾਲ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ",
      steps: [
        {
          title: "ਕਾਲ ਕਰੋ ਜਾਂ ਆਨਲਾਈਨ ਬੁੱਕ ਕਰੋ",
          body: "ਫ਼ੋਨ ਅਸਲੀ ਇਨਸਾਨ ਚੁੱਕਦਾ ਹੈ। ਅਸੀਂ ਤੁਹਾਨੂੰ ਪਹੁੰਚਣ ਦਾ ਦੋ ਘੰਟਿਆਂ ਦਾ ਸਮਾਂ ਦਿੰਦੇ ਹਾਂ।",
        },
        {
          title: "ਰਸਤੇ ਵਿੱਚ ਹੋਣ ’ਤੇ ਅਸੀਂ ਟੈਕਸਟ ਕਰਦੇ ਹਾਂ",
          body: "ਤੁਹਾਡੇ ਟੈਕਨੀਸ਼ੀਅਨ ਦੇ ਨਾਮ ਅਤੇ ਫ਼ੋਟੋ ਨਾਲ, ਤਾਂ ਜੋ ਤੁਹਾਨੂੰ ਪਤਾ ਹੋਵੇ ਕਿ ਦਰਵਾਜ਼ੇ ’ਤੇ ਕੌਣ ਹੈ।",
        },
        {
          title: "ਤੁਸੀਂ ਕੀਮਤ ਮਨਜ਼ੂਰ ਕਰਦੇ ਹੋ",
          body: "ਤੁਹਾਡਾ ਟੈਕਨੀਸ਼ੀਅਨ ਸਮੱਸਿਆ ਦੀ ਜਾਂਚ ਕਰਕੇ ਤੁਹਾਨੂੰ ਤੈਅ ਕੀਮਤਾਂ ਵਾਲੇ ਵਿਕਲਪ ਦਿਖਾਉਂਦਾ ਹੈ।",
        },
        {
          title: "ਠੀਕ, ਸਾਫ਼, ਗਰੰਟੀ ਨਾਲ",
          body: "ਅਸੀਂ ਕੰਮ ਦੀ ਜਾਂਚ ਕਰਦੇ ਹਾਂ, ਸਫ਼ਾਈ ਕਰਦੇ ਹਾਂ, ਅਤੇ ਲਿਖਤੀ ਵਾਰੰਟੀ ਦਿੰਦੇ ਹਾਂ।",
        },
      ],
    },
    team: {
      title: "ਜਿਨ੍ਹਾਂ ਨਾਲ ਤੁਸੀਂ ਗੱਲ ਕਰੋਗੇ",
      portrait: "ਤਸਵੀਰ:",
      since: "ਸ਼ਾਮਲ ਹੋਏ:",
    },
    form: {
      name: "ਪੂਰਾ ਨਾਮ",
      phone: "ਫ਼ੋਨ",
      email: "ਈਮੇਲ",
      address: "ਗਲੀ ਦਾ ਪਤਾ",
      postalCode: "ਡਾਕ ਕੋਡ",
      service: "ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ?",
      somethingElse: "ਕੁਝ ਹੋਰ",
      date: "ਪਸੰਦੀਦਾ ਤਾਰੀਖ਼",
      window: {
        label: "ਸਮਾਂ",
        any: "ਕਿਸੇ ਵੀ ਸਮੇਂ",
        morning: "ਸਵੇਰ (8–12)",
        afternoon: "ਦੁਪਹਿਰ (12–4)",
        evening: "ਸ਼ਾਮ (4–7)",
      },
      details: "ਸਾਨੂੰ ਦੱਸੋ ਕੀ ਹੋ ਰਿਹਾ ਹੈ",
      smsConsent:
        "ਮੈਨੂੰ ਮੁਲਾਕਾਤ ਦੀਆਂ ਅੱਪਡੇਟਾਂ ਅਤੇ ਟੈਕਨੀਸ਼ੀਅਨ ਦੇ ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ ਟੈਕਸਟ ਕਰੋ।",
      callback: `ਕਾਰੋਬਾਰੀ ਸਮੇਂ ਦੌਰਾਨ ਅਸੀਂ 15 ਮਿੰਟਾਂ ਵਿੱਚ ਵਾਪਸ ਕਾਲ ਕਰਦੇ ਹਾਂ। ਐਮਰਜੈਂਸੀ ਵਿੱਚ, ${phone} ’ਤੇ ਕਾਲ ਕਰੋ।`,
      notification: {
        subject: `ਸੇਵਾ ਲਈ ਨਵੀਂ ਬੇਨਤੀ – ${name} ਵੈੱਬਸਾਈਟ`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
