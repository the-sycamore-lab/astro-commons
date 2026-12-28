import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * Punjabi wording in Gurmukhi, for the company in the given locale, addressing
 * the visitor as ਤੁਸੀਂ. Written in the owner's first person, phrased so that
 * no verb gives away the owner's gender.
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
    ownerName,
    firstName,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "ਸੇਵਾਵਾਂ",
        specials: "ਛੋਟਾਂ",
        serviceAreas: "ਕੰਮ ਦੇ ਇਲਾਕੇ",
        reviews: "ਸਮੀਖਿਆਵਾਂ",
        about: "ਮੇਰੇ ਬਾਰੇ",
        faq: "ਸਵਾਲ",
        contact: "ਸੰਪਰਕ",
        home: "ਮੁੱਖ ਪੰਨਾ",
        works: "ਮੇਰੇ ਕੀਤੇ ਕੰਮ",
        blog: "ਬਲੌਗ",
      },
      main: "ਮੁੱਖ",
      footer: "ਫੁੱਟਰ",
      breadcrumb: "ਪੰਨੇ ਦਾ ਰਸਤਾ",
      language: "ਭਾਸ਼ਾ",
    },
    skipToContent: "ਸਮੱਗਰੀ ’ਤੇ ਜਾਓ",
    menu: "ਮੀਨੂ",
    logoHome: `${name} ਮੁੱਖ ਪੰਨਾ`,
    textMe: "ਮੈਨੂੰ ਮੈਸੇਜ ਕਰੋ",
    textPhone: `${phone} ’ਤੇ ਮੈਸੇਜ ਕਰੋ`,
    callPhone: `${phone} ’ਤੇ ਕਾਲ ਕਰੋ`,
    callShort: "ਕਾਲ ਕਰੋ",
    textOrCall: "ਮੈਸੇਜ ਜਾਂ ਕਾਲ",
    bookOnline: "ਸਮਾਂ ਬੁੱਕ ਕਰੋ",
    requestService: "ਬੇਨਤੀ ਭੇਜੋ",
    switchToDark: "ਡਾਰਕ ਮੋਡ ’ਤੇ ਜਾਓ",
    switchToLight: "ਲਾਈਟ ਮੋਡ ’ਤੇ ਜਾਓ",
    photoPlaceholder: "ਫੋਟੋ:",
    starsLabel: "ਸਟਾਰ (5 ਵਿੱਚੋਂ)",
    availability: {
      updated: "ਅੱਪਡੇਟ:",
    },
    hero: {
      title: `ਹੈਲੋ, ਮੈਂ ${firstName} ਹਾਂ।`,
      titleNoOwner: `ਹੈਲੋ, ਇਹ ${name} ਹੈ।`,
      intro: city
        ? `ਮੇਰਾ ਕੰਮ ${city} ਦੇ ਆਲੇ-ਦੁਆਲੇ ਦੇ ਘਰਾਂ ਵਿੱਚ ਹੈ, ਅਤੇ ਮੇਰੇ ਨਾਲ ਕੋਈ ਹੋਰ ਨਹੀਂ ਹੁੰਦਾ। ਜਿਹੜਾ ਇਨਸਾਨ ਤੁਹਾਡੇ ਮੈਸੇਜ ਦਾ ਜਵਾਬ ਦਿੰਦਾ ਹੈ, ਉਹੀ ਆ ਕੇ ਠੀਕ ਕਰਦਾ ਹੈ।`
        : "ਮੇਰੇ ਨਾਲ ਕੋਈ ਹੋਰ ਨਹੀਂ ਹੁੰਦਾ। ਜਿਹੜਾ ਇਨਸਾਨ ਤੁਹਾਡੇ ਮੈਸੇਜ ਦਾ ਜਵਾਬ ਦਿੰਦਾ ਹੈ, ਉਹੀ ਆ ਕੇ ਠੀਕ ਕਰਦਾ ਹੈ।",
      orCall: `ਜਾਂ ${phone} ’ਤੇ ਕਾਲ ਕਰੋ`,
      signoff: "ਜਲਦੀ ਗੱਲ ਕਰਾਂਗੇ,",
      photoAlt: ownerName ? `${ownerName} ਦੀ ਤਸਵੀਰ` : `${name} ਦੀ ਤਸਵੀਰ`,
      photoBrief: "ਬਾਹਰ, ਕੁਦਰਤੀ ਰੋਸ਼ਨੀ ਵਿੱਚ ਸਿਰ ਅਤੇ ਮੋਢਿਆਂ ਦੀ ਤਸਵੀਰ",
    },
    owner: {
      title: "ਮੇਰੇ ਬਾਰੇ ਥੋੜ੍ਹਾ ਜਿਹਾ",
      credentials: "ਲਾਇਸੈਂਸ ਅਤੇ ਸਿਖਲਾਈ",
    },
    credentials: {
      title: "ਲਾਇਸੈਂਸ ਹੈ, ਬੀਮਾ ਹੈ, ਅਤੇ ਹਰ ਕੰਮ ਮੇਰੇ ਆਪਣੇ ਹੱਥੀਂ",
      intro:
        "ਕੋਈ ਸਬ-ਕੰਟਰੈਕਟਰ ਨਹੀਂ, ਅਤੇ ਕੋਈ ਅਜਿਹਾ ਬੰਦਾ ਨਹੀਂ ਜਿਸ ਨੂੰ ਤੁਸੀਂ ਮਿਲੇ ਨਾ ਹੋਵੋ। ਮੇਰੇ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਸੀਂ ਇਹ ਸਭ ਜਾਂਚ ਸਕਦੇ ਹੋ।",
      bonded: "ਬਾਂਡਡ",
      ratingCount: "{platform} ਉੱਤੇ {count} ਸਮੀਖਿਆਵਾਂ",
      ratingOn: "{platform} ਉੱਤੇ",
      years: years ? `${founded} ਤੋਂ ਕਾਰੋਬਾਰ ਵਿੱਚ, ${years} ਸਾਲ` : "",
      memberOf: "ਮੈਂਬਰ",
      promises: "ਹਰ ਕੰਮ ਉੱਤੇ ਵਾਅਦਾ",
    },
    promises: {
      title: "ਹਰ ਕੰਮ ’ਤੇ ਮੇਰਾ ਵਾਅਦਾ",
      intro:
        "ਜੇ ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਗੱਲ ਪੂਰੀ ਨਾ ਹੋਵੇ, ਤਾਂ ਮੈਨੂੰ ਦੱਸੋ ਤਾਂ ਜੋ ਮੈਂ ਉਸ ਨੂੰ ਠੀਕ ਕਰ ਸਕਾਂ।",
    },
    process: {
      title: "ਕੰਮ ਕਿਵੇਂ ਹੁੰਦਾ ਹੈ",
      steps: [
        {
          title: "ਤੁਸੀਂ ਮੈਨੂੰ ਮੈਸੇਜ ਕਰੋ",
          body: "ਦੱਸੋ ਕੀ ਹੋ ਰਿਹਾ ਹੈ। ਇੱਕ ਫੋਟੋ ਜਾਂ ਛੋਟੀ ਵੀਡੀਓ ਬਹੁਤ ਮਦਦ ਕਰਦੀ ਹੈ।",
        },
        {
          title: "ਮੇਰੇ ਵੱਲੋਂ ਅੰਦਾਜ਼ਨ ਕੀਮਤ",
          body: "ਆਮ ਤੌਰ ’ਤੇ ਕੁਝ ਘੰਟਿਆਂ ਵਿੱਚ, ਨਾਲ ਹੀ ਉਹ ਪਹਿਲਾ ਦਿਨ ਜਦੋਂ ਮੈਂ ਆ ਸਕਾਂ।",
        },
        {
          title: "ਘਰ ਆ ਕੇ ਪੱਕੀ ਕੀਮਤ",
          body: "ਕੰਮ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ, ਲਿਖਤੀ ਰੂਪ ਵਿੱਚ। ਤੁਹਾਡੀ ਹਾਂ ਤੋਂ ਬਾਅਦ ਇਹ ਨਹੀਂ ਬਦਲਦੀ।",
        },
        {
          title: "ਮੁਰੰਮਤ ਅਤੇ ਸਫ਼ਾਈ",
          body: "ਫਿਰ ਤੁਹਾਨੂੰ ਦਿਖਾਉਣਾ ਕਿ ਕੀ ਕੀਤਾ, ਅਤੇ ਬਿੱਲ ਮੈਸੇਜ ਰਾਹੀਂ ਭੇਜਣਾ।",
        },
      ],
    },
    services: {
      title: "ਮੇਰੇ ਕੰਮ, ਅਤੇ ਆਮ ਤੌਰ ’ਤੇ ਉਹਨਾਂ ਦਾ ਖ਼ਰਚਾ",
      seeAll: "ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਅਤੇ ਕੀਮਤਾਂ",
      usually: "ਆਮ ਤੌਰ ’ਤੇ",
      priceOnSite: "ਕੀਮਤ ਮੌਕੇ ’ਤੇ",
      note: "ਇਹ ਆਮ ਕੀਮਤਾਂ ਦੀ ਰੇਂਜ ਹੈ, ਪੱਕਾ ਹਿਸਾਬ ਨਹੀਂ। ਕੰਮ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਨੂੰ ਪੱਕੀ ਕੀਮਤ ਮਿਲੇਗੀ, ਅਤੇ ਉਹ ਬਦਲੇਗੀ ਨਹੀਂ।",
      detail: {
        price: "ਆਮ ਕੀਮਤ",
        signs: "ਮੈਨੂੰ ਕਦੋਂ ਬੁਲਾਉਣਾ ਹੈ",
        related: "ਮੇਰੇ ਹੋਰ ਕੰਮ",
        textAbout: "ਇਸ ਬਾਰੇ ਮੈਨੂੰ ਮੈਸੇਜ ਕਰੋ",
        textAboutBody:
          "ਸਮੱਸਿਆ ਦੀ ਫੋਟੋ ਭੇਜੋ, ਅਤੇ ਜਵਾਬ ਵਿੱਚ ਪਤਾ ਲੱਗ ਜਾਵੇਗਾ ਕਿ ਇਹ ਮੇਰੇ ਵੱਸ ਦਾ ਕੰਮ ਹੈ ਜਾਂ ਨਹੀਂ, ਅਤੇ ਲਗਭਗ ਕਿੰਨਾ ਖ਼ਰਚਾ ਆਵੇਗਾ।",
        photoBrief: "ਕੰਮ ਚੱਲਦੇ ਹੋਏ",
      },
    },
    works: {
      title: "ਹਾਲ ਹੀ ਵਿੱਚ ਕੀਤੇ ਮੇਰੇ ਕੰਮ",
      intro:
        "ਹਾਲੀਆ ਕੰਮਾਂ ਦੇ ਕੁਝ ਨੋਟ, ਦਿਨ ਦੇ ਅਖ਼ੀਰ ’ਤੇ ਲਿਖੇ ਹੋਏ, ਅਤੇ ਜਦੋਂ ਯਾਦ ਰਿਹਾ ਤਾਂ ਫੋਟੋਆਂ ਸਮੇਤ।",
      seeAll: "ਮੇਰੇ ਸਾਰੇ ਕੰਮ ਵੇਖੋ",
      readStory: "ਮੇਰੇ ਨੋਟ ਪੜ੍ਹੋ",
      serviceTitle: "ਇਸ ਵਰਗੇ ਮੇਰੇ ਕੀਤੇ ਕੰਮ",
      areaTitle: "ਨੇੜੇ-ਤੇੜੇ ਮੇਰੇ ਕੀਤੇ ਕੰਮ",
      play: "ਵੀਡੀਓ ਚਲਾਓ",
    },
    blog: {
      title: "ਮੇਰੀ ਕਾਪੀ ਵਿੱਚੋਂ",
      intro:
        "ਉਹ ਗੱਲਾਂ ਜੋ ਕੰਮ ਦੌਰਾਨ ਮੈਨੂੰ ਵਾਰ-ਵਾਰ ਸਮਝਾਉਣੀਆਂ ਪੈਂਦੀਆਂ ਹਨ, ਲਿਖ ਕੇ ਰੱਖੀਆਂ ਹਨ ਤਾਂ ਜੋ ਮੇਰੀ ਲੋੜ ਪੈਣ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਡੇ ਕੋਲ ਹੋਣ।",
      seeAll: "ਮੇਰਾ ਲਿਖਿਆ ਸਭ ਕੁਝ",
      readMore: "ਬਾਕੀ ਪੜ੍ਹੋ",
      by: "ਲੇਖਕ: {author}",
      more: "ਮੇਰੀ ਕਾਪੀ ਵਿੱਚੋਂ ਹੋਰ",
    },
    reviews: {
      title: "ਉਹਨਾਂ ਦੇ ਆਪਣੇ ਸ਼ਬਦਾਂ ਵਿੱਚ",
      listTitle: "ਹੁਣ ਤੱਕ ਦੀਆਂ ਸਾਰੀਆਂ ਸਮੀਖਿਆਵਾਂ",
      summary: rating
        ? [
            reviewSource && `${reviewSource} ’ਤੇ`,
            reviewCount && `${reviewCount} ਸਮੀਖਿਆਵਾਂ ਦੀ`,
            `ਔਸਤ 5 ਵਿੱਚੋਂ ${rating}`,
          ]
            .filter(Boolean)
            .join(" ") + "।"
        : "",
      leave: "ਮੇਰੇ ਲਈ ਸਮੀਖਿਆ ਲਿਖੋ",
      readMore: "ਹੋਰ ਸਮੀਖਿਆਵਾਂ ਪੜ੍ਹੋ",
    },
    cta: {
      textCard: {
        title: "ਮੇਰੇ ਤੱਕ ਪਹੁੰਚਣ ਦਾ ਸਭ ਤੋਂ ਤੇਜ਼ ਤਰੀਕਾ ਮੈਸੇਜ ਹੈ।",
        intro:
          "ਫ਼ੋਨ ਵੱਜਣ ਵੇਲੇ ਅਕਸਰ ਮੇਰਾ ਸਿਰ ਕਿਸੇ ਸਿੰਕ ਦੇ ਹੇਠਾਂ ਹੁੰਦਾ ਹੈ। ਮੈਸੇਜਾਂ ਦਾ ਜਵਾਬ ਕੰਮਾਂ ਦੇ ਵਿਚਕਾਰ ਦੇਣਾ ਸੌਖਾ ਹੈ, ਜ਼ਿਆਦਾਤਰ ਇੱਕ-ਦੋ ਘੰਟਿਆਂ ਵਿੱਚ।",
        example: firstName
          ? `ਹੈਲੋ ${firstName} ਜੀ, ਸਾਡੀ ਰਸੋਈ ਦੇ ਸਿੰਕ ਦਾ ਪਾਣੀ ਬਹੁਤ ਹੌਲੀ ਨਿਕਲਦਾ ਹੈ। ਫੋਟੋ ਨਾਲ ਭੇਜੀ ਹੈ। ਕੀ ਤੁਸੀਂ ਇਸ ਹਫ਼ਤੇ ਦੇਖ ਸਕਦੇ ਹੋ?`
          : "ਹੈਲੋ ਜੀ, ਸਾਡੀ ਰਸੋਈ ਦੇ ਸਿੰਕ ਦਾ ਪਾਣੀ ਬਹੁਤ ਹੌਲੀ ਨਿਕਲਦਾ ਹੈ। ਫੋਟੋ ਨਾਲ ਭੇਜੀ ਹੈ। ਕੀ ਤੁਸੀਂ ਇਸ ਹਫ਼ਤੇ ਦੇਖ ਸਕਦੇ ਹੋ?",
        exampleLabel: "ਪਹਿਲੇ ਮੈਸੇਜ ਦੀ ਇੱਕ ਮਿਸਾਲ",
        titleNoText: "ਮੇਰੇ ਤੱਕ ਪਹੁੰਚਣ ਦਾ ਸਭ ਤੋਂ ਤੇਜ਼ ਤਰੀਕਾ ਕਾਲ ਹੈ।",
        introNoText:
          "ਜੇ ਮੈਂ ਕਿਸੇ ਕੰਮ ’ਤੇ ਹੋਵਾਂ, ਤਾਂ ਵਾਪਸ ਕਾਲ ਆਵੇਗੀ, ਆਮ ਤੌਰ ’ਤੇ ਇੱਕ-ਦੋ ਘੰਟਿਆਂ ਵਿੱਚ।",
      },
      plain: {
        title: "ਕੋਈ ਚੀਜ਼ ਠੀਕ ਤਰ੍ਹਾਂ ਕੰਮ ਨਹੀਂ ਕਰ ਰਹੀ?",
        intro: "ਮੈਨੂੰ ਦੱਸੋ। ਅੱਜ ਹੀ ਜਵਾਬ ਮਿਲੇਗਾ।",
        textOrCall: "ਮੈਸੇਜ ਜਾਂ ਕਾਲ",
        call: "ਕਾਲ ਕਰੋ",
      },
    },
    specials: {
      title: "ਥੋੜ੍ਹੀਆਂ ਛੋਟਾਂ",
      intro: "ਮੈਸੇਜ ਕਰਦੇ ਸਮੇਂ ਬੱਸ ਦੱਸ ਦਿਓ। ਹਰ ਫੇਰੀ ’ਤੇ ਇੱਕ।",
      expires: "ਆਖ਼ਰੀ ਤਾਰੀਖ਼:",
    },
    areas: {
      title: "ਕੰਮ ਦੇ ਇਲਾਕੇ",
      intro: city
        ? `ਮੇਰਾ ਕੰਮ ${city} ਦੇ ਨੇੜੇ-ਤੇੜੇ ਹੀ ਹੈ, ਇਸ ਲਈ ਤੁਹਾਨੂੰ ਮੇਰੇ ਸਫ਼ਰ ਦੇ ਸਮੇਂ ਦੇ ਪੈਸੇ ਨਹੀਂ ਦੇਣੇ ਪੈਂਦੇ।`
        : "ਮੇਰਾ ਕੰਮ ਘਰ ਦੇ ਨੇੜੇ-ਤੇੜੇ ਹੀ ਹੈ, ਇਸ ਲਈ ਤੁਹਾਨੂੰ ਮੇਰੇ ਸਫ਼ਰ ਦੇ ਸਮੇਂ ਦੇ ਪੈਸੇ ਨਹੀਂ ਦੇਣੇ ਪੈਂਦੇ।",
      mapTitle: `${name} ਦੇ ਕੰਮ ਦੇ ਇਲਾਕੇ ਦਾ ਨਕਸ਼ਾ`,
      postalCodesCovered: "ਡਾਕ ਕੋਡ:",
    },
    contact: {
      textTitle: "ਮੈਸੇਜ",
      textBody:
        "ਲਗਭਗ ਹਰ ਗੱਲ ਲਈ ਸਭ ਤੋਂ ਵਧੀਆ। ਹੋ ਸਕੇ ਤਾਂ ਫੋਟੋ ਭੇਜੋ, ਕੰਮਾਂ ਦੇ ਵਿਚਕਾਰ ਜਵਾਬ ਆ ਜਾਵੇਗਾ।",
      callTitle: "ਕਾਲ",
      callBody:
        "ਜੇ ਫ਼ੋਨ ਨਾ ਚੁੱਕਿਆ ਜਾਵੇ, ਤਾਂ ਮੈਂ ਕਿਸੇ ਗਾਹਕ ਕੋਲ ਹਾਂ। ਸੁਨੇਹਾ ਛੱਡੋ, ਵਾਪਸ ਕਾਲ ਜ਼ਰੂਰ ਆਵੇਗੀ।",
      emailTitle: "ਈਮੇਲ",
      emailBody: "ਕਾਗ਼ਜ਼ਾਤ, ਬਿੱਲਾਂ ਅਤੇ ਹਰ ਉਸ ਗੱਲ ਲਈ ਜਿਸ ਦੀ ਕੋਈ ਕਾਹਲੀ ਨਹੀਂ।",
      hours: "ਕੰਮ ਦਾ ਸਮਾਂ",
      base: "ਮੇਰਾ ਟਿਕਾਣਾ",
      mapTitle: `${name} ਤੱਕ ਦਾ ਨਕਸ਼ਾ`,
      formTitle: "ਲਿਖ ਕੇ ਦੱਸਣਾ ਪਸੰਦ ਹੈ?",
      formIntro: "ਇਹ ਭਰੋ, ਮੇਰੇ ਵੱਲੋਂ ਮੈਸੇਜ ਜਾਂ ਕਾਲ ਆ ਜਾਵੇਗੀ।",
      messageTitle: "ਐਪ",
      messageBody:
        "ਜੇ ਤੁਸੀਂ ਕੋਈ ਐਪ ਵਰਤਣਾ ਪਸੰਦ ਕਰੋ, ਤਾਂ ਉੱਥੇ ਵੀ ਕੰਮਾਂ ਦੇ ਵਿਚਕਾਰ ਜਵਾਬ ਆ ਜਾਵੇਗਾ।",
    },
    contactLinks: {
      call: "ਕਾਲ ਕਰੋ",
      text: "ਮੈਸੇਜ ਕਰੋ",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "ਈਮੇਲ",
      whatsappMessage: firstName
        ? `ਸਤ ਸ੍ਰੀ ਅਕਾਲ ${firstName} ਜੀ, ਮੈਨੂੰ ਤੁਹਾਡੀ ਵੈੱਬਸਾਈਟ ਮਿਲੀ ਅਤੇ ਮੇਰਾ ਇੱਕ ਸਵਾਲ ਹੈ।`
        : "ਸਤ ਸ੍ਰੀ ਅਕਾਲ ਜੀ, ਮੈਨੂੰ ਤੁਹਾਡੀ ਵੈੱਬਸਾਈਟ ਮਿਲੀ ਅਤੇ ਮੇਰਾ ਇੱਕ ਸਵਾਲ ਹੈ।",
    },
    faq: {
      title: "ਕੁਝ ਸਿੱਧੇ-ਸਾਦੇ ਜਵਾਬ",
      all: "ਸਾਰੇ ਸਵਾਲ",
    },
    footer: {
      signoff: "ਇੱਥੋਂ ਤੱਕ ਪੜ੍ਹਨ ਲਈ ਧੰਨਵਾਦ।",
      signoffBody:
        "ਜੇ ਕੁਝ ਲੀਕ ਹੋ ਰਿਹਾ ਹੈ, ਟਪਕ ਰਿਹਾ ਹੈ ਜਾਂ ਬੱਸ ਠੀਕ ਨਹੀਂ ਲੱਗਦਾ, ਤਾਂ ਮੈਨੂੰ ਮੈਸੇਜ ਕਰੋ। ਜਿੰਨੀ ਜਲਦੀ ਪਤਾ ਲੱਗੇ, ਓਨਾ ਚੰਗਾ।",
      reach: "ਮੇਰੇ ਨਾਲ ਸੰਪਰਕ",
      hours: "ਸਮਾਂ",
      pages: "ਪੰਨੇ",
      privacy: "ਨਿੱਜਤਾ",
    },
    form: {
      name: "ਤੁਹਾਡਾ ਨਾਮ",
      phone: "ਫ਼ੋਨ",
      email: "ਈਮੇਲ",
      address: "ਗਲੀ ਦਾ ਪਤਾ",
      postalCode: "ਡਾਕ ਕੋਡ",
      service: "ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ?",
      somethingElse: "ਕੁਝ ਹੋਰ",
      details: "ਕੀ ਹੋ ਰਿਹਾ ਹੈ?",
      textBack: "ਕਾਲ ਦੀ ਬਜਾਏ ਮੈਸੇਜ ਰਾਹੀਂ ਜਵਾਬ ਦਿਓ",
      submit: "ਭੇਜੋ",
      callback: `ਕੰਮ ਵਾਲੇ ਦਿਨਾਂ ਵਿੱਚ ਕੁਝ ਘੰਟਿਆਂ ਵਿੱਚ ਜਵਾਬ ਮਿਲ ਜਾਂਦਾ ਹੈ। ਜੇ ਛੱਤ ਵਿੱਚੋਂ ਪਾਣੀ ਆ ਰਿਹਾ ਹੈ, ਤਾਂ ${phone} ’ਤੇ ਕਾਲ ਕਰੋ।`,
      notification: {
        subject: `${name} ਦੀ ਵੈੱਬਸਾਈਟ ਤੋਂ ਨਵੀਂ ਬੇਨਤੀ`,
        from: `${name} ਵੈੱਬਸਾਈਟ`,
      },
    },
  };
}
