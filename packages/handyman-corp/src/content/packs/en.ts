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
    affiliations,
    membershipName,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "Services",
        specials: "Specials",
        serviceAreas: "Service areas",
        reviews: "Reviews",
        about: "About",
        faq: "FAQ",
        contact: "Contact",
        home: "Home",
        works: "Our work",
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
    bookOnline: "Book online",
    requestService: "Request service",
    reviews: {
      leave: "Leave us a review",
      grid: {
        title: "What neighbors say",
      },
      spotlight: {
        title: "Rated by the people we’ve worked for",
      },
      readMore: "Read more reviews",
      readOn: `Read them on ${reviewSource || "Google"}`,
      date: "on",
    },
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    photoPlaceholder: "Photo:",
    starsLabel: "out of 5 stars",
    specials: {
      seeAll: "See all specials",
      title: "Current specials",
      intro: "Mention the offer when you call or book. One per visit.",
      expires: "Expires",
      claim: "Claim by phone",
    },
    footer: {
      years: `${years} years`,
      facts: "one phone number.",
      allAreas: "All areas",
      getInTouch: "Get in touch",
      rights: "All rights reserved.",
      privacy: "Privacy",
      sitemap: "Sitemap",
    },
    ratedValue: `Rated ${rating}`,
    ratingAverage: `${rating} average`,
    byNeighbors: `by ${reviewCount} neighbors`,
    fromReviews: `from ${reviewCount} reviews`,
    reviewCount: `${reviewCount} reviews`,
    onSource: `on ${reviewSource}`,
    yearsServingCity: `${years} years serving ${city} families`,
    yearsInCity: `${years} years in ${city}`,
    yearsInBusiness: `${years} years in business`,
    licensedEmployees: "Licensed, background-checked employees",
    open247: "Open 24/7",
    sameDayService: "Same-day service",
    priceAgreed: "Price agreed before work starts",
    hero: {
      form: {
        title: "Done right, priced up front, finished today.",
        requestTitle: "Request a visit",
      },
      livery: {
        title: "Something broken? A licensed pro can be at your door today.",
      },
      picker: {
        title: "Tell us what’s wrong. We’ll send the right person.",
        question: "What do you need help with?",
        postalCode: "Postal code",
        next: "Next",
        ratherTalk: "Rather talk?",
        photoAlt: `${name} technician at a customer’s front door`,
        photoBrief:
          "Technician in uniform at a customer's front door, van behind",
      },
    },
    trust: {
      credentials: "Credentials",
      since: `Since ${founded}, ${years} years`,
      stars: `${rating} stars`,
      bonded: "Bonded",
      reviews: "reviews",
      ratings: "Review ratings",
      certifications: "Certifications and memberships",
      guarantees: "Our guarantees",
    },
    ledger: {
      facts: "Company facts",
      founded: "Year founded",
      jobs: "Jobs completed",
      staff: "on staff",
      memberOf: `Member of ${affiliations}.`,
      familyOwned: `Family-owned for ${years} years.`,
    },
    cta: {
      emergency: {
        title: "Something urgent? Call now.",
        readyTitle: "Ready when you are.",
        readyBody: "Same-day appointments, Monday to Saturday.",
      },
      split: {
        emergencyTitle: "It’s an emergency",
        waitTitle: "It can wait a day or two",
        emergencyBody: "Something broken that can’t wait until tomorrow.",
        bookBody:
          "Pick a time that suits you. We’ll confirm by text and send a photo of your technician before they arrive.",
      },
    },
    services: {
      title: "What we fix",
      indexTitle: "Services",
      seeAll: "See all services",
      priceFrom: "From",
      priceStartingAt: "Starting at",
      freeEstimate: "Free estimate",
      detail: {
        signs: "Signs you need this",
        related: "Related services",
        available247: "Available 24/7",
        book: "Book this service",
        photoBrief: "in progress",
      },
      categoriesTitle: "Our services",
    },
    works: {
      title: "Recent jobs",
      intro:
        "A few of the jobs we’ve finished lately, with photos from the day.",
      seeAll: "See all our work",
      readStory: "Read how it went",
      serviceTitle: "Jobs like this one",
      areaTitle: "Recent jobs nearby",
      play: "Play video",
    },
    blog: {
      title: "From the blog",
      intro: "Advice and news from our crew.",
      seeAll: "See all posts",
      readMore: "Read the post",
      by: "By {author}",
      more: "More from the blog",
    },
    staff: "licensed technicians",
    areas: {
      title: city ? `Serving ${city} and nearby` : "Serving the whole area",
      intro:
        "Don’t see your town? Call us. If we can reach you within the hour, we’ll come.",
      mapTitle: `Map of the ${name} service area`,
      postalCodesCovered: "Postal codes covered:",
    },
    contact: {
      callOrText: "Call or text",
      hours: "Office hours",
      shop: "Shop",
      mapTitle: `Map to ${name}`,
    },
    contactLinks: {
      call: "Call us",
      text: "Text us",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Email us",
      whatsappMessage: `Hi ${name}, I’d like to request service.`,
    },
    faq: {
      title: "Questions we hear a lot",
      all: "All questions",
    },
    financing: {
      ask: "Ask about financing",
    },
    guarantees: {
      title: "Our promises, in writing",
      intro:
        "Every job, every technician. If we don’t keep one of these, tell us and we’ll make it right.",
      photoAlt: "Technician laying a drop cloth before starting work",
      photoBrief: "Technician in shoe covers laying a drop cloth indoors",
    },
    membership: {
      cancel: "Cancel any time.",
      join: `Join the ${membershipName}`,
      body: "Catch small problems before they turn into big repairs. One yearly visit, and you skip the line whenever something goes wrong.",
    },
    process: {
      title: "How a service call works",
      steps: [
        {
          title: "Call or book online",
          body: "A real person answers. We give you a two-hour arrival window.",
        },
        {
          title: "We text when we’re on the way",
          body: "With your technician’s name and photo, so you know who’s at the door.",
        },
        {
          title: "You approve the price",
          body: "Your technician diagnoses the problem and shows you options with flat-rate prices.",
        },
        {
          title: "Fixed, cleaned up, guaranteed",
          body: "We test the work, clean up, and back it with a written warranty.",
        },
      ],
    },
    team: {
      title: "The people you’ll talk to",
      portrait: "Portrait of",
      since: "since",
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
      smsConsent:
        "Text me appointment updates and the technician's arrival time.",
      callback: `We call back within 15 minutes during business hours. In an emergency, call ${phone}.`,
      notification: {
        subject: `New service request – ${name} website`,
        from: `${name} website`,
      },
    },
  };
}
