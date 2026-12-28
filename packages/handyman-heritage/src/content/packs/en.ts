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
    generations,
  } = await getCompanyFacts(locale);
  const ordinals = [
    "First generation",
    "Second generation",
    "Third generation",
    "Fourth generation",
    "Fifth generation",
    "Sixth generation",
  ];
  const generation = ordinals[generations - 1]?.toLocaleLowerCase(locale);
  return {
    nav: {
      links: {
        services: "Services",
        works: "Past jobs",
        blog: "Shop notes",
        specials: "Specials",
        serviceAreas: "Service areas",
        reviews: "Reviews",
        about: "Our story",
        faq: "FAQ",
        contact: "Contact",
        home: "Home",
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
    bookOnline: "Book online",
    requestService: "Request a visit",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    photoPlaceholder: "Photo:",
    starsLabel: "out of 5 stars",
    seal: {
      established: founded ? `Est. ${founded}` : "Family owned",
      label: founded ? `${name}, established ${founded}` : name,
    },
    header: {
      since: founded ? `Family-run since ${founded}` : "Family-run",
      callUs: "Call the shop",
    },
    hero: {
      seal: {
        kicker: [city, generation].filter(Boolean).join(", "),
        title: "Our name is on the truck, so we do the job right.",
      },
      storefront: {
        title: "Same family, same phone number, same standard of work.",
        visit: "Visit the shop",
        photoAlt: `The ${name} shop front`,
        photoBrief:
          "The shop front with the painted sign, a work truck parked out front",
      },
    },
    credentials: {
      title: "Credentials",
      license: "License",
      insured: "Insurance",
      bonded: "Bond",
      bondedValue: "Bonded",
      rating: "Rating",
      reviewCount: "{count} reviews",
      verify: "Check on {platform}",
      years: "In business",
      yearsValue: years ? `${years} years` : "",
      certifications: "Certifications",
      guarantees: "Guarantees",
      memberOf: "Member of",
    },
    timeline: {
      title: "The family behind the name",
      intro: years
        ? `${years} years, handed down from parent to child, with the same promise every time.`
        : "Handed down from parent to child, with the same promise every time.",
      ordinals,
    },
    services: {
      title: "What we do",
      ledgerTitle: "Our work, by trade",
      seeAll: "See all services",
      priceFrom: "from",
      priceStartingAt: "Starting at",
      freeEstimate: "Free estimate",
      detail: {
        signs: "Signs it’s time to call",
        related: "Related work",
        available247: "Emergency calls answered day and night",
        book: "Ask for this job",
        photoBrief: "in progress",
      },
    },
    staff: "licensed tradespeople",
    reviews: {
      title: "Letters from the neighborhood",
      columnTitle: "What our customers tell us",
      leave: "Leave us a review",
      readMore: "Read more reviews",
      readOn: `Read them on ${reviewSource || "Google"}`,
      date: "on",
      average: `${rating} average`,
      fromReviews: `from ${reviewCount} reviews`,
      onSource: `on ${reviewSource}`,
    },
    guarantee: {
      title: "Our workmanship guarantee",
      intro:
        "We put our family name on every job. If our work doesn’t hold up, call us and we come back and put it right.",
      signed: "Signed",
    },
    specials: {
      seeAll: "See all specials",
      title: "Current specials",
      intro: "Mention the offer when you call. One per visit.",
      expires: "Good through",
      claim: "Call to claim",
    },
    works: {
      title: "From the job book",
      intro:
        "A few jobs from the family’s book, with the photos we took on the day.",
      seeAll: "Open the whole job book",
      readStory: "Read the job notes",
      serviceTitle: "Jobs like this one, from our book",
      areaTitle: "Jobs we’ve done nearby",
      play: "Play video",
    },
    blog: {
      title: "Notes from the shop",
      intro:
        "What the family has learned in other people’s basements, written down between jobs.",
      seeAll: "Read all the shop notes",
      readMore: "Read the note",
      by: "By {author}",
      more: "More notes from the shop",
    },
    cta: {
      signboard: {
        title: "Call the shop. A real person answers.",
        body: "Appointments Monday to Saturday, usually within the week.",
      },
      card: {
        title: "Keep our number by the phone",
        intro:
          "Most of our work comes from customers who call us back years later.",
      },
    },
    footer: {
      motto: "If our name is on it, we stand behind it.",
      visit: "Visit or call",
      allAreas: "All areas",
      rights: "All rights reserved.",
      privacy: "Privacy",
      sitemap: "Sitemap",
    },
    areas: {
      title: city ? `Serving ${city} and its neighbors` : "Where we work",
      intro:
        "Don’t see your town? Call and ask. If we can get there, we’ll come.",
      home: "Home base",
      mapTitle: `Map of the ${name} service area`,
      postalCodesCovered: "Postal codes covered:",
    },
    contact: {
      callOrText: "Call or text",
      hours: "Shop hours",
      shop: "The shop",
      mapTitle: `Map to ${name}`,
    },
    contactLinks: {
      call: `Call ${phone}`,
      text: "Send a text",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Email the shop",
      whatsappMessage: `Hello ${name}, I’d like to ask about a job.`,
    },
    faq: {
      title: "Questions we hear a lot",
      all: "All questions",
    },
    team: {
      title: "The family and the crew",
      portrait: "Portrait of",
      since: "Since",
    },
    form: {
      name: "Full name",
      phone: "Phone",
      email: "Email",
      address: "Street address",
      postalCode: "Postal code",
      service: "What do you need?",
      somethingElse: "Something else",
      date: "Preferred date",
      window: {
        label: "Time window",
        any: "Any time",
        morning: "Morning (8–12)",
        afternoon: "Afternoon (12–4)",
        evening: "Evening (4–7)",
      },
      details: "Tell us what's going on",
      smsConsent: "Text me to confirm the appointment.",
      callback: `We call back the same working day. If it can’t wait, call ${phone}.`,
      notification: {
        subject: `New service request – ${name} website`,
        from: `${name} website`,
      },
    },
  };
}
