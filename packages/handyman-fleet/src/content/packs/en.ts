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
    rating,
    reviewCount,
    reviewSource,
    membershipName,
    techsOnRoad,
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
        contact: "Book & contact",
        home: "Home",
        works: "Job log",
        blog: "Blog",
      },
      main: "Main",
      footer: "Footer",
      breadcrumb: "Breadcrumb",
      language: "Language",
      serviceLines: "Services by line",
      allServices: "All services",
    },
    skipToContent: "Skip to content",
    menu: "Menu",
    logoHome: `${name} home`,
    callPhone: `Call ${phone}`,
    bookOnline: "Book online",
    bookVisit: "Book a visit",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    photoPlaceholder: "Photo:",
    starsLabel: "out of 5 stars",
    lines: {
      residential: "Residential",
      commercial: "Commercial",
    },
    status: {
      open247: "Dispatch open 24/7",
      sameDay: "Same-day dispatch",
      onTheRoad: `${techsOnRoad} technicians on the road`,
    },
    stats: {
      label: "Company figures",
      techsOnRoad: "Technicians on the road on a weekday",
      averageArrival: "Average arrival, same-day calls",
      jobsThisYear: "Jobs completed this year",
      technicians: "Licensed technicians on staff",
      rating: "Average rating",
      founded: "Dispatching since",
      license: "License",
      insured: "Insurance",
    },
    credentials: {
      label: "Credentials",
      ratings: "Ratings on review sites",
      reviewCount: "{count} reviews",
      bonded: "Surety bond",
      bondedYes: "Bonded",
      certifications: "Certifications",
      affiliations: "Member of",
      guarantees: "Guarantees",
    },
    hero: {
      booking: {
        title: "Pick an arrival window. We’ll send a licensed technician.",
        formTitle: "Book a visit",
      },
      board: {
        title: "A full dispatch desk, a truck already nearby.",
      },
    },
    booking: {
      title: "Book a visit",
      intro:
        "Choose a window and tell us what’s wrong. Dispatch calls to confirm the time and the price range before anyone drives out.",
      phoneTitle: "Rather talk to dispatch?",
      phoneBody: "A dispatcher answers, not a phone menu.",
      steps: {
        job: "The job",
        when: "When",
        who: "Where and who",
      },
    },
    form: {
      line: "This is for a",
      name: "Full name",
      phone: "Phone",
      email: "Email",
      address: "Street address",
      postalCode: "Postal code",
      service: "What do you need?",
      somethingElse: "Something else",
      freeEstimate: "A free estimate",
      date: "Preferred day",
      window: {
        label: "Arrival window",
        any: "First available",
        morning: "Morning, 8–12",
        afternoon: "Afternoon, 12–4",
        evening: "Evening, 4–7",
      },
      details: "Tell us what’s going on",
      smsConsent: "Text me the confirmation and my technician’s arrival time.",
      callback: `Dispatch calls back within 15 minutes during office hours. In an emergency, call ${phone}.`,
      submit: "Request this visit",
      notification: {
        subject: `New booking request – ${name} website`,
        from: `${name} website`,
      },
    },
    services: {
      title: "Service lines",
      seeAll: "See all services",
      priceFrom: "From",
      freeEstimate: "Free estimate",
      linesLabel: "Service line",
      detail: {
        signs: "Signs you need this",
        related: "Related services",
        available247: "Dispatched 24/7",
        book: "Book this service",
        photoBrief: "in progress",
        priceStartingAt: "Starting at",
        offeredFor: "Offered for",
      },
    },
    works: {
      title: "From the job log",
      intro:
        "Closed tickets from the last few months: what the technician found, what they did, and photos from the truck.",
      seeAll: "Open the full job log",
      readStory: "Read the job notes",
      serviceTitle: "Logged jobs for this service",
      areaTitle: "Recent jobs in this area",
      play: "Play video",
    },
    blog: {
      title: "Notes from the field",
      intro: "Advice from our technicians and news from the dispatch desk.",
      seeAll: "Read all the field notes",
      readMore: "Read the note",
      by: "Filed by {author}",
      more: "More notes from the field",
    },
    commercial: {
      accounts: "Call the commercial desk",
      servicesTitle: "Commercial services",
      sectorsTitle: "Who we work for",
    },
    reviews: {
      title: "Reviews from recent jobs",
      readMore: "Read more reviews",
      readOn: `Read them on ${reviewSource || "Google"}`,
      leave: "Leave us a review",
      date: "on",
    },
    ratingAverage: `${rating} average`,
    fromReviews: `from ${reviewCount} reviews`,
    reviewCount: `${reviewCount} reviews`,
    onSource: `on ${reviewSource}`,
    process: {
      title: "From your call to a fixed job",
      steps: [
        {
          title: "You book a window",
          body: "Online or on the phone. Dispatch confirms the time within 15 minutes.",
        },
        {
          title: "The nearest truck is assigned",
          body: "We route by location and skill, so the technician arrives with the right parts.",
        },
        {
          title: "We text when they’re on the way",
          body: "With the technician’s name, photo and a live arrival estimate.",
        },
        {
          title: "You approve a flat price",
          body: "Options in writing before work starts. Fixed, tested and cleaned up the same visit.",
        },
      ],
    },
    membership: {
      join: `Join ${membershipName}`,
      cancel: "Cancel any time.",
      body: "One yearly inspection, and a place at the front of the dispatch queue whenever something goes wrong.",
      perk: "What’s included",
      member: "Member",
      standard: "Standard",
      included: "Included",
      notIncluded: "Not included",
    },
    financing: {
      ask: "Ask about financing",
      term: "Term",
      rate: "Rate",
      note: "Details",
    },
    guarantees: {
      title: "Our service standards",
      intro:
        "The same on every job, whichever technician gets the call. If we miss one, tell us and we’ll make it right.",
    },
    areas: {
      title: city ? `Coverage across ${city} and nearby` : "Our coverage",
      intro:
        "Trucks start the day spread across the area, so most calls get someone within the hour. Don’t see your town? Call dispatch.",
      mapTitle: `Map of the ${name} service area`,
      postalCodesCovered: "Postal codes covered:",
      postalCodeCount: "postal codes",
      homeBase: "Home base",
    },
    contact: {
      callOrText: "Call or text dispatch",
      sendText: "Send a text",
      hours: "Office hours",
      office: "Office and warehouse",
      email: "Email",
      mapTitle: `Map to ${name}`,
    },
    contactLinks: {
      call: "Call dispatch",
      text: "Text us",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Email us",
      whatsappMessage: `Hi ${name}, I’d like to book a visit.`,
    },
    faq: {
      title: "Questions dispatch hears a lot",
      all: "All questions",
    },
    team: {
      title: "The people running the desk",
      portrait: "Portrait of",
      since: "since",
    },
    specials: {
      seeAll: "See all specials",
      title: "Current specials",
      intro: "Mention the offer when you call or book. One per visit.",
      expires: "Expires",
      claim: "Claim by phone",
    },
    footer: {
      office: "Office",
      allAreas: "All areas",
      getInTouch: "Dispatch",
      rights: "All rights reserved.",
      privacy: "Privacy",
      sitemap: "Sitemap",
    },
    cta: {
      dispatch: {
        title: "Something urgent? Dispatch is answering now.",
        readyTitle: "Ready when you are.",
        readyBody: "Same-day windows, Monday to Saturday.",
      },
      lines: {
        residentialTitle: "For your home",
        residentialBody:
          "Pick an arrival window online. We confirm by text and send your technician’s photo before they arrive.",
        commercialTitle: "For your business",
        commercialBody:
          "One account for every site, after-hours work so you stay open, and invoices your accounts team can read.",
      },
    },
  };
}
