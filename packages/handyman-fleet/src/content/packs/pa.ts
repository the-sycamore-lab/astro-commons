import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/** Punjabi wording (Gurmukhi script), addressing the visitor respectfully as ਤੁਸੀਂ. */
export async function pa(locale: string): Promise<LocalePack> {
  const {
    name,
    city,
    phone,
    rating,
    reviewCount,
    reviewSource,
    membershipName,
    techsOnRoad,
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
        contact: "ਬੁਕਿੰਗ ਅਤੇ ਸੰਪਰਕ",
        home: "ਮੁੱਖ ਪੰਨਾ",
        works: "ਕੰਮਾਂ ਦਾ ਰਿਕਾਰਡ",
        blog: "ਬਲੌਗ",
      },
      main: "ਮੁੱਖ",
      footer: "ਫੁੱਟਰ",
      breadcrumb: "ਬ੍ਰੈੱਡਕ੍ਰੰਬ",
      language: "ਭਾਸ਼ਾ",
      serviceLines: "ਸ਼੍ਰੇਣੀ ਅਨੁਸਾਰ ਸੇਵਾਵਾਂ",
      allServices: "ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ",
    },
    skipToContent: "ਸਮੱਗਰੀ ’ਤੇ ਜਾਓ",
    menu: "ਮੀਨੂ",
    logoHome: `${name} ਮੁੱਖ ਪੰਨਾ`,
    callPhone: `${phone} ’ਤੇ ਕਾਲ ਕਰੋ`,
    bookOnline: "ਆਨਲਾਈਨ ਬੁੱਕ ਕਰੋ",
    bookVisit: "ਵਿਜ਼ਿਟ ਬੁੱਕ ਕਰੋ",
    switchToDark: "ਡਾਰਕ ਮੋਡ ’ਤੇ ਜਾਓ",
    switchToLight: "ਲਾਈਟ ਮੋਡ ’ਤੇ ਜਾਓ",
    photoPlaceholder: "ਫ਼ੋਟੋ:",
    starsLabel: "ਸਟਾਰ (5 ਵਿੱਚੋਂ)",
    lines: {
      residential: "ਘਰੇਲੂ",
      commercial: "ਵਪਾਰਕ",
    },
    status: {
      open247: "ਡਿਸਪੈਚ 24/7 ਖੁੱਲ੍ਹਾ",
      sameDay: "ਉਸੇ ਦਿਨ ਡਿਸਪੈਚ",
      onTheRoad: `${techsOnRoad} ਟੈਕਨੀਸ਼ੀਅਨ ਸੜਕ ’ਤੇ`,
    },
    stats: {
      label: "ਕੰਪਨੀ ਦੇ ਅੰਕੜੇ",
      techsOnRoad: "ਕੰਮ ਵਾਲੇ ਦਿਨ ਸੜਕ ’ਤੇ ਟੈਕਨੀਸ਼ੀਅਨ",
      averageArrival: "ਔਸਤ ਪਹੁੰਚ, ਉਸੇ ਦਿਨ ਦੀਆਂ ਕਾਲਾਂ",
      jobsThisYear: "ਇਸ ਸਾਲ ਪੂਰੇ ਕੀਤੇ ਕੰਮ",
      technicians: "ਸਟਾਫ਼ ਵਿੱਚ ਲਾਇਸੈਂਸਸ਼ੁਦਾ ਟੈਕਨੀਸ਼ੀਅਨ",
      rating: "ਔਸਤ ਰੇਟਿੰਗ",
      founded: "ਡਿਸਪੈਚ ਦੀ ਸ਼ੁਰੂਆਤ",
      license: "ਲਾਇਸੈਂਸ",
      insured: "ਬੀਮਾ",
    },
    credentials: {
      label: "ਪ੍ਰਮਾਣ ਪੱਤਰ",
      ratings: "ਸਮੀਖਿਆ ਸਾਈਟਾਂ ’ਤੇ ਰੇਟਿੰਗ",
      reviewCount: "{count} ਸਮੀਖਿਆਵਾਂ",
      bonded: "ਬੌਂਡ",
      bondedYes: "ਬੌਂਡਡ",
      certifications: "ਸਰਟੀਫਿਕੇਸ਼ਨ",
      affiliations: "ਮੈਂਬਰਸ਼ਿਪ",
      guarantees: "ਗਾਰੰਟੀਆਂ",
    },
    hero: {
      booking: {
        title: "ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ ਚੁਣੋ। ਅਸੀਂ ਲਾਇਸੈਂਸਸ਼ੁਦਾ ਟੈਕਨੀਸ਼ੀਅਨ ਭੇਜਾਂਗੇ।",
        formTitle: "ਵਿਜ਼ਿਟ ਬੁੱਕ ਕਰੋ",
      },
      board: {
        title: "ਪੂਰਾ ਡਿਸਪੈਚ ਡੈਸਕ, ਅਤੇ ਇੱਕ ਟਰੱਕ ਪਹਿਲਾਂ ਹੀ ਨੇੜੇ।",
      },
    },
    booking: {
      title: "ਵਿਜ਼ਿਟ ਬੁੱਕ ਕਰੋ",
      intro:
        "ਸਮਾਂ ਚੁਣੋ ਅਤੇ ਦੱਸੋ ਕਿ ਕੀ ਖ਼ਰਾਬ ਹੈ। ਕਿਸੇ ਦੇ ਨਿਕਲਣ ਤੋਂ ਪਹਿਲਾਂ ਡਿਸਪੈਚ ਤੁਹਾਨੂੰ ਕਾਲ ਕਰਕੇ ਸਮਾਂ ਅਤੇ ਕੀਮਤ ਦੀ ਹੱਦ ਪੱਕੀ ਕਰਦਾ ਹੈ।",
      phoneTitle: "ਡਿਸਪੈਚ ਨਾਲ ਗੱਲ ਕਰਨਾ ਪਸੰਦ ਕਰੋਗੇ?",
      phoneBody: "ਫ਼ੋਨ ਮੀਨੂ ਨਹੀਂ, ਡਿਸਪੈਚਰ ਜਵਾਬ ਦਿੰਦਾ ਹੈ।",
      steps: {
        job: "ਕੰਮ",
        when: "ਕਦੋਂ",
        who: "ਕਿੱਥੇ ਅਤੇ ਕੌਣ",
      },
    },
    form: {
      line: "ਇਹ ਕਿਸ ਲਈ ਹੈ",
      name: "ਪੂਰਾ ਨਾਮ",
      phone: "ਫ਼ੋਨ",
      email: "ਈਮੇਲ",
      address: "ਗਲੀ ਦਾ ਪਤਾ",
      postalCode: "ਡਾਕ ਕੋਡ",
      service: "ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ?",
      somethingElse: "ਕੁਝ ਹੋਰ",
      freeEstimate: "ਮੁਫ਼ਤ ਅੰਦਾਜ਼ਾ",
      date: "ਪਸੰਦੀਦਾ ਦਿਨ",
      window: {
        label: "ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ",
        any: "ਜਿੰਨੀ ਜਲਦੀ ਹੋ ਸਕੇ",
        morning: "ਸਵੇਰ, 8–12",
        afternoon: "ਦੁਪਹਿਰ, 12–4",
        evening: "ਸ਼ਾਮ, 4–7",
      },
      details: "ਸਾਨੂੰ ਦੱਸੋ ਕਿ ਕੀ ਹੋ ਰਿਹਾ ਹੈ",
      smsConsent:
        "ਮੈਨੂੰ ਪੁਸ਼ਟੀ ਅਤੇ ਮੇਰੇ ਟੈਕਨੀਸ਼ੀਅਨ ਦੇ ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ ਟੈਕਸਟ ਕਰੋ।",
      callback: `ਦਫ਼ਤਰ ਦੇ ਸਮੇਂ ਦੌਰਾਨ ਡਿਸਪੈਚ 15 ਮਿੰਟਾਂ ਵਿੱਚ ਵਾਪਸ ਕਾਲ ਕਰਦਾ ਹੈ। ਐਮਰਜੈਂਸੀ ਵਿੱਚ ${phone} ’ਤੇ ਕਾਲ ਕਰੋ।`,
      submit: "ਇਹ ਵਿਜ਼ਿਟ ਬੇਨਤੀ ਭੇਜੋ",
      notification: {
        subject: `ਨਵੀਂ ਬੁਕਿੰਗ ਬੇਨਤੀ – ${name} ਵੈੱਬਸਾਈਟ`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
    services: {
      title: "ਸੇਵਾ ਸ਼੍ਰੇਣੀਆਂ",
      seeAll: "ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਵੇਖੋ",
      priceFrom: "ਸ਼ੁਰੂਆਤੀ ਕੀਮਤ",
      freeEstimate: "ਮੁਫ਼ਤ ਅੰਦਾਜ਼ਾ",
      linesLabel: "ਸੇਵਾ ਸ਼੍ਰੇਣੀ",
      detail: {
        signs: "ਇਸ ਦੀ ਲੋੜ ਦੇ ਸੰਕੇਤ",
        related: "ਸਬੰਧਤ ਸੇਵਾਵਾਂ",
        available247: "24/7 ਡਿਸਪੈਚ",
        book: "ਇਹ ਸੇਵਾ ਬੁੱਕ ਕਰੋ",
        photoBrief: "ਕੰਮ ਜਾਰੀ",
        priceStartingAt: "ਸ਼ੁਰੂਆਤੀ ਕੀਮਤ",
        offeredFor: "ਕਿਨ੍ਹਾਂ ਲਈ",
      },
    },
    works: {
      title: "ਕੰਮਾਂ ਦੇ ਰਿਕਾਰਡ ਵਿੱਚੋਂ",
      intro:
        "ਪਿਛਲੇ ਕੁਝ ਮਹੀਨਿਆਂ ਦੇ ਪੂਰੇ ਹੋਏ ਕੰਮ: ਟੈਕਨੀਸ਼ੀਅਨ ਨੂੰ ਕੀ ਮਿਲਿਆ, ਉਸ ਨੇ ਕੀ ਕੀਤਾ, ਅਤੇ ਟਰੱਕ ਤੋਂ ਖਿੱਚੀਆਂ ਫ਼ੋਟੋਆਂ।",
      seeAll: "ਕੰਮਾਂ ਦਾ ਪੂਰਾ ਰਿਕਾਰਡ ਵੇਖੋ",
      readStory: "ਕੰਮ ਦੇ ਨੋਟ ਪੜ੍ਹੋ",
      serviceTitle: "ਇਸ ਸੇਵਾ ਦੇ ਦਰਜ ਕੰਮ",
      areaTitle: "ਇਸ ਖੇਤਰ ਦੇ ਹਾਲੀਆ ਕੰਮ",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    blog: {
      title: "ਫ਼ੀਲਡ ਤੋਂ ਨੋਟ",
      intro: "ਸਾਡੇ ਟੈਕਨੀਸ਼ੀਅਨਾਂ ਦੀ ਸਲਾਹ ਅਤੇ ਡਿਸਪੈਚ ਦੀਆਂ ਖ਼ਬਰਾਂ।",
      seeAll: "ਫ਼ੀਲਡ ਦੇ ਸਾਰੇ ਨੋਟ ਪੜ੍ਹੋ",
      readMore: "ਨੋਟ ਪੜ੍ਹੋ",
      by: "ਲੇਖਕ: {author}",
      more: "ਫ਼ੀਲਡ ਤੋਂ ਹੋਰ ਨੋਟ",
    },
    commercial: {
      accounts: "ਵਪਾਰਕ ਡੈਸਕ ਨੂੰ ਕਾਲ ਕਰੋ",
      servicesTitle: "ਵਪਾਰਕ ਸੇਵਾਵਾਂ",
      sectorsTitle: "ਅਸੀਂ ਕਿਨ੍ਹਾਂ ਲਈ ਕੰਮ ਕਰਦੇ ਹਾਂ",
    },
    reviews: {
      title: "ਹਾਲੀਆ ਕੰਮਾਂ ਦੀਆਂ ਸਮੀਖਿਆਵਾਂ",
      readMore: "ਹੋਰ ਸਮੀਖਿਆਵਾਂ ਪੜ੍ਹੋ",
      readOn: `${reviewSource || "Google"} ’ਤੇ ਪੜ੍ਹੋ`,
      leave: "ਸਾਨੂੰ ਸਮੀਖਿਆ ਦਿਓ",
      date: "· ਸਰੋਤ:",
    },
    ratingAverage: `${rating} ਔਸਤ`,
    fromReviews: `${reviewCount} ਸਮੀਖਿਆਵਾਂ ਤੋਂ`,
    reviewCount: `${reviewCount} ਸਮੀਖਿਆਵਾਂ`,
    onSource: `${reviewSource} ’ਤੇ`,
    process: {
      title: "ਤੁਹਾਡੀ ਕਾਲ ਤੋਂ ਪੂਰੇ ਹੋਏ ਕੰਮ ਤੱਕ",
      steps: [
        {
          title: "ਤੁਸੀਂ ਸਮਾਂ ਬੁੱਕ ਕਰਦੇ ਹੋ",
          body: "ਆਨਲਾਈਨ ਜਾਂ ਫ਼ੋਨ ’ਤੇ। ਡਿਸਪੈਚ 15 ਮਿੰਟਾਂ ਵਿੱਚ ਸਮਾਂ ਪੱਕਾ ਕਰਦਾ ਹੈ।",
        },
        {
          title: "ਸਭ ਤੋਂ ਨੇੜਲਾ ਟਰੱਕ ਲਗਾਇਆ ਜਾਂਦਾ ਹੈ",
          body: "ਅਸੀਂ ਥਾਂ ਅਤੇ ਹੁਨਰ ਮੁਤਾਬਕ ਭੇਜਦੇ ਹਾਂ, ਤਾਂ ਜੋ ਟੈਕਨੀਸ਼ੀਅਨ ਸਹੀ ਪੁਰਜ਼ਿਆਂ ਨਾਲ ਪਹੁੰਚੇ।",
        },
        {
          title: "ਰਸਤੇ ਵਿੱਚ ਹੋਣ ’ਤੇ ਅਸੀਂ ਟੈਕਸਟ ਕਰਦੇ ਹਾਂ",
          body: "ਟੈਕਨੀਸ਼ੀਅਨ ਦੇ ਨਾਮ, ਫ਼ੋਟੋ ਅਤੇ ਪਹੁੰਚਣ ਦੇ ਲਾਈਵ ਅੰਦਾਜ਼ੇ ਨਾਲ।",
        },
        {
          title: "ਤੁਸੀਂ ਪੱਕੀ ਕੀਮਤ ਮਨਜ਼ੂਰ ਕਰਦੇ ਹੋ",
          body: "ਕੰਮ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਲਿਖਤੀ ਵਿਕਲਪ। ਉਸੇ ਵਿਜ਼ਿਟ ਵਿੱਚ ਠੀਕ, ਜਾਂਚਿਆ ਅਤੇ ਸਾਫ਼।",
        },
      ],
    },
    membership: {
      join: `${membershipName} ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ`,
      cancel: "ਕਦੇ ਵੀ ਰੱਦ ਕਰੋ।",
      body: "ਸਾਲ ਵਿੱਚ ਇੱਕ ਜਾਂਚ, ਅਤੇ ਜਦੋਂ ਵੀ ਕੁਝ ਖ਼ਰਾਬ ਹੋਵੇ, ਡਿਸਪੈਚ ਕਤਾਰ ਵਿੱਚ ਸਭ ਤੋਂ ਅੱਗੇ ਥਾਂ।",
      perk: "ਕੀ ਸ਼ਾਮਲ ਹੈ",
      member: "ਮੈਂਬਰ",
      standard: "ਆਮ",
      included: "ਸ਼ਾਮਲ",
      notIncluded: "ਸ਼ਾਮਲ ਨਹੀਂ",
    },
    financing: {
      ask: "ਫ਼ਾਈਨੈਂਸਿੰਗ ਬਾਰੇ ਪੁੱਛੋ",
      term: "ਮਿਆਦ",
      rate: "ਦਰ",
      note: "ਵੇਰਵੇ",
    },
    guarantees: {
      title: "ਸਾਡੇ ਸੇਵਾ ਮਿਆਰ",
      intro:
        "ਹਰ ਕੰਮ ’ਤੇ ਇੱਕੋ ਜਿਹੇ, ਕਾਲ ਭਾਵੇਂ ਕਿਸੇ ਵੀ ਟੈਕਨੀਸ਼ੀਅਨ ਨੂੰ ਜਾਵੇ। ਜੇ ਅਸੀਂ ਕਿਸੇ ਵਿੱਚ ਚੂਕ ਜਾਈਏ, ਸਾਨੂੰ ਦੱਸੋ ਅਤੇ ਅਸੀਂ ਠੀਕ ਕਰਾਂਗੇ।",
    },
    areas: {
      title: city ? `${city} ਅਤੇ ਆਸ-ਪਾਸ ਕਵਰੇਜ` : "ਸਾਡੀ ਕਵਰੇਜ",
      intro:
        "ਟਰੱਕ ਦਿਨ ਦੀ ਸ਼ੁਰੂਆਤ ਪੂਰੇ ਇਲਾਕੇ ਵਿੱਚ ਫੈਲ ਕੇ ਕਰਦੇ ਹਨ, ਇਸ ਲਈ ਜ਼ਿਆਦਾਤਰ ਕਾਲਾਂ ’ਤੇ ਘੰਟੇ ਦੇ ਅੰਦਰ ਕੋਈ ਪਹੁੰਚ ਜਾਂਦਾ ਹੈ। ਤੁਹਾਡਾ ਸ਼ਹਿਰ ਨਹੀਂ ਦਿਸਦਾ? ਡਿਸਪੈਚ ਨੂੰ ਕਾਲ ਕਰੋ।",
      mapTitle: `${name} ਸੇਵਾ ਖੇਤਰ ਦਾ ਨਕਸ਼ਾ`,
      postalCodesCovered: "ਕਵਰ ਕੀਤੇ ਡਾਕ ਕੋਡ:",
      postalCodeCount: "ਡਾਕ ਕੋਡ",
      homeBase: "ਮੁੱਖ ਅੱਡਾ",
    },
    contact: {
      callOrText: "ਡਿਸਪੈਚ ਨੂੰ ਕਾਲ ਜਾਂ ਟੈਕਸਟ ਕਰੋ",
      sendText: "ਟੈਕਸਟ ਭੇਜੋ",
      hours: "ਦਫ਼ਤਰ ਦਾ ਸਮਾਂ",
      office: "ਦਫ਼ਤਰ ਅਤੇ ਗੋਦਾਮ",
      email: "ਈਮੇਲ",
      mapTitle: `${name} ਤੱਕ ਦਾ ਨਕਸ਼ਾ`,
    },
    contactLinks: {
      call: "ਡਿਸਪੈਚ ਨੂੰ ਕਾਲ ਕਰੋ",
      text: "ਟੈਕਸਟ ਭੇਜੋ",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "ਈਮੇਲ ਕਰੋ",
      whatsappMessage: `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${name}, ਮੈਨੂੰ ਇੱਕ ਵਿਜ਼ਿਟ ਬੁੱਕ ਕਰਨੀ ਹੈ।`,
    },
    faq: {
      title: "ਸਵਾਲ ਜੋ ਡਿਸਪੈਚ ਅਕਸਰ ਸੁਣਦਾ ਹੈ",
      all: "ਸਾਰੇ ਸਵਾਲ",
    },
    team: {
      title: "ਡੈਸਕ ਚਲਾਉਣ ਵਾਲੇ ਲੋਕ",
      portrait: "ਤਸਵੀਰ:",
      since: "ਟੀਮ ਵਿੱਚ ਸ਼ਾਮਲ:",
    },
    specials: {
      seeAll: "ਸਾਰੀਆਂ ਪੇਸ਼ਕਸ਼ਾਂ ਵੇਖੋ",
      title: "ਮੌਜੂਦਾ ਪੇਸ਼ਕਸ਼ਾਂ",
      intro: "ਕਾਲ ਜਾਂ ਬੁਕਿੰਗ ਕਰਨ ਵੇਲੇ ਪੇਸ਼ਕਸ਼ ਦਾ ਜ਼ਿਕਰ ਕਰੋ। ਹਰ ਵਿਜ਼ਿਟ ’ਤੇ ਇੱਕ।",
      expires: "ਆਖ਼ਰੀ ਤਾਰੀਖ਼",
      claim: "ਫ਼ੋਨ ’ਤੇ ਲਓ",
    },
    footer: {
      office: "ਦਫ਼ਤਰ",
      allAreas: "ਸਾਰੇ ਖੇਤਰ",
      getInTouch: "ਡਿਸਪੈਚ",
      rights: "ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।",
      privacy: "ਪਰਦੇਦਾਰੀ",
      sitemap: "ਸਾਈਟਮੈਪ",
    },
    cta: {
      dispatch: {
        title: "ਕੁਝ ਜ਼ਰੂਰੀ ਹੈ? ਡਿਸਪੈਚ ਹੁਣੇ ਜਵਾਬ ਦੇ ਰਿਹਾ ਹੈ।",
        readyTitle: "ਜਦੋਂ ਤੁਸੀਂ ਤਿਆਰ ਹੋਵੋ।",
        readyBody: "ਉਸੇ ਦਿਨ ਦੇ ਸਮੇਂ, ਸੋਮਵਾਰ ਤੋਂ ਸ਼ਨੀਵਾਰ।",
      },
      lines: {
        residentialTitle: "ਤੁਹਾਡੇ ਘਰ ਲਈ",
        residentialBody:
          "ਆਨਲਾਈਨ ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ ਚੁਣੋ। ਅਸੀਂ ਟੈਕਸਟ ਰਾਹੀਂ ਪੱਕਾ ਕਰਦੇ ਹਾਂ ਅਤੇ ਪਹੁੰਚਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਡੇ ਟੈਕਨੀਸ਼ੀਅਨ ਦੀ ਫ਼ੋਟੋ ਭੇਜਦੇ ਹਾਂ।",
        commercialTitle: "ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਲਈ",
        commercialBody:
          "ਹਰ ਸਾਈਟ ਲਈ ਇੱਕ ਖਾਤਾ, ਕੰਮਕਾਜੀ ਸਮੇਂ ਤੋਂ ਬਾਅਦ ਕੰਮ ਤਾਂ ਜੋ ਤੁਸੀਂ ਖੁੱਲ੍ਹੇ ਰਹੋ, ਅਤੇ ਬਿੱਲ ਜੋ ਤੁਹਾਡੀ ਅਕਾਊਂਟਸ ਟੀਮ ਸਮਝ ਸਕੇ।",
      },
    },
  };
}
