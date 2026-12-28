import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * English wording, for the company in the given locale: also the fallback for
 * languages the library doesn't ship.
 */
export async function en(locale: string): Promise<LocalePack> {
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
  const onSource = reviewSource ? ` on ${reviewSource}` : "";
  return {
    nav: {
      links: {
        services: "What we fix",
        specials: "Deals",
        serviceAreas: "Where we work",
        reviews: "Neighbors say",
        about: "Our family",
        faq: "Questions",
        contact: "Get in touch",
        home: "Home",
        works: "Jobs we’ve done",
        blog: "Blog",
      },
      main: "Main",
      footer: "Footer",
      breadcrumb: "Breadcrumb",
      language: "Language",
    },
    skipToContent: "Skip to content",
    menu: "Menu",
    logoHome: `${name} home`,
    callPhone: `Call ${phone}`,
    bookOnline: "Book a visit online",
    requestService: "Ask for a visit",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    photoPlaceholder: "Photo:",
    starsLabel: "out of 5 stars",
    ratedValue: `Rated ${rating}${onSource}`,
    header: {
      hours: "Open {days}, {time}",
      answeredBy: "{name} usually picks up.",
      call: "Give us a call",
    },
    hero: {
      photo: {
        title: "We’re a family who fixes things, and we’d be glad to help.",
        caption: "From left: {names}",
        ratingWithCount: `Rated ${rating} by ${reviewCount} neighbors${onSource}`,
        photoAlt: `The ${name} family together outside the shop`,
        photoBrief:
          "The whole family on the front steps, everyone in work clothes, a little laughter",
      },
      letter: {
        title: `A note from ${name}`,
        greeting: "Dear neighbor,",
        body: [
          "We’re a small family business. When you call, one of us answers, and one of us comes to your door.",
          "We tell you the price before we start, we tidy up before we leave, and if something we fixed acts up, we come back.",
          "Thank you for thinking of us. We’d be glad to help.",
        ],
        signOff: "With thanks,",
        photoAlt: `The ${name} family`,
        photoBrief: "Snapshot of the family, cropped square",
      },
    },
    credentials: {
      label: "Licenses and credentials",
      since: founded ? `Family-run since ${founded}` : "Family-run",
      reviewCount: "{count} reviews",
      bonded: "Bonded",
      promises: "What we promise",
    },
    family: {
      title: "Meet the family",
      intro:
        "There aren’t many of us, so you’ll get to know us. Here’s who you’ll talk to, and who’ll turn up at your door.",
      portrait: "Portrait of {name}",
      since: "With us since {year}",
      askAbout: "Ask about {topic}",
    },
    story: {
      title: "How we got started",
      milestones: "Along the way",
    },
    community: {
      title: "When we’re not working",
      intro: city
        ? `${city} has been good to us. Here’s where you’ll find us off the clock.`
        : "Here’s where you’ll find us off the clock.",
    },
    pricing: {
      title: "What things cost",
      intro:
        "No surprise fees and no pushy extras. These are our usual prices, and we’ll always tell you the total before we start.",
    },
    promises: {
      title: "What we promise",
      intro: "Every job, whoever of us comes out. If we miss one, tell us.",
    },
    services: {
      title: "What we can help with",
      listTitle: "Everything we do",
      seeAll: "See everything we do",
      priceFrom: "Usually from",
      freeEstimate: "Free estimate",
      detail: {
        signs: "You might notice",
        related: "Often done together",
        book: "Ask us about this",
        priceNote: "We’ll confirm the price before any work starts.",
        photoBrief: "in progress",
      },
    },
    works: {
      title: "Jobs for our neighbors",
      intro:
        "A few jobs from the last while, with the photos we took on the day and what we found when we got there.",
      seeAll: "See all our jobs",
      readStory: "Read how it went",
      serviceTitle: "Jobs like this one we’ve done",
      areaTitle: "Jobs we’ve done nearby",
      play: "Play video",
    },
    blog: {
      title: "Tips from our family",
      intro:
        "Things we’ve learned fixing our neighbors’ houses, written down so you can use them too.",
      seeAll: "Read all our tips",
      readMore: "Read the whole thing",
      by: "Written by {author}",
      more: "More tips from us",
    },
    reviews: {
      leave: "Leave us a review",
      notes: { title: "Notes from our neighbors" },
      quote: { title: "Kind words from neighbors" },
      summary: reviewCount
        ? `${rating} average from ${reviewCount} reviews${onSource}.`
        : `${rating} average${onSource}.`,
      readMore: "Read more from our neighbors",
      readOn: `Read them${onSource || " online"}`,
    },
    cta: {
      card: {
        title: "Something not working right?",
        body: "Give us a call and we’ll find a time that suits you.",
        bodyWithName: "Give us a call. {name} will find a time that suits you.",
      },
      band: {
        title: "We’re just down the road.",
        body: "Call, and one of the family will pick up.",
      },
    },
    specials: {
      seeAll: "See this month’s deals",
      title: "Neighbor deals",
      intro: "Mention the deal when you call. One per visit.",
      expires: "Good through",
      claim: "Call to claim",
      promo: "{amount} {title}.",
    },
    areas: {
      title: city ? `Around ${city}` : "Where we work",
      intro: "Don’t see your town? Call anyway. If we can get to you, we will.",
      mapTitle: `Map of where ${name} works`,
      postalCodesCovered: "Postal codes we cover:",
    },
    contact: {
      callOrText: "Call or text",
      hours: "When we’re open",
      visit: "Stop by",
      mapTitle: `Map to ${name}`,
    },
    faq: {
      title: "Questions people ask us",
      all: "See all the questions",
    },
    contactLinks: {
      call: "Call us",
      text: "Send us a text",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Email us",
      whatsappMessage: "Hello! I’d like to ask about a repair at my house.",
    },
    footer: {
      thanks: years
        ? `Thanks for trusting us these ${years} years.`
        : "Thanks for stopping by.",
      aroundHere: "Where we work",
      allAreas: "All the towns",
      findUs: "Find us",
      rights: "All rights reserved.",
      privacy: "Privacy",
      sitemap: "Sitemap",
    },
    form: {
      name: "Your name",
      phone: "Phone",
      email: "Email",
      address: "Street address",
      postalCode: "Postal code",
      service: "What can we help with?",
      somethingElse: "Something else",
      date: "A day that suits you",
      window: {
        label: "Time of day",
        any: "Any time",
        morning: "Morning (8–12)",
        afternoon: "Afternoon (12–4)",
        evening: "Evening (4–7)",
      },
      details: "Tell us what’s going on",
      smsConsent: "Text me to confirm the visit and when we’re on the way.",
      callback: `We’ll call you back the same day during business hours. If it’s urgent, call ${phone}.`,
      notification: {
        subject: `New visit request from the ${name} website`,
        from: `${name} website`,
      },
    },
  };
}
