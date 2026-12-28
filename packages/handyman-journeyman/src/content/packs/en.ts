import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * English wording, for the company in the given locale: also the fallback for
 * languages the library doesn't ship. Written in the first person, as the one
 * person who runs the business and does the work.
 */
export async function en(locale: string): Promise<LocalePack> {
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
        services: "Services & prices",
        specials: "Specials",
        serviceAreas: "Where I work",
        reviews: "Reviews",
        about: "About me",
        faq: "FAQ",
        contact: "Contact",
        home: "Home",
        works: "Past jobs",
        blog: "Notebook",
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
    requestService: "Send a job ticket",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    photoPlaceholder: "Photo:",
    starsLabel: "out of 5 stars",
    ratedValue: `Rated ${rating}`,
    fromReviews: `from ${reviewCount} reviews`,
    onSource: `on ${reviewSource}`,
    header: {
      callOrText: "Call or text",
    },
    stamp: {
      licensed: "Licensed & insured",
    },
    credentials: {
      title: "Check me out first",
      intro:
        "Before you let anyone into your house, look them up. Here is everything I can show you, with links to check it.",
      sheet: "Credentials on file",
      ratings: "Ratings",
      reviews: "reviews",
      license: "License no.",
      insured: "Insurance",
      bond: "Bond",
      bonded: "Bonded",
      inBusiness: "In business",
      years: years ? `${years} years, since ${founded}` : "",
      certifications: "Certifications",
      affiliations: "Member of",
      guarantees: "Guaranteed",
    },
    hero: {
      ticket: {
        title: "The small jobs on your list, done properly.",
        intro:
          "Repairs, fixtures, patching and assembly. You get the price before I start, and I clean up before I leave.",
        orTicket: "or fill in a job ticket",
      },
      rates: {
        title: "Fair rates, written down before I start.",
        intro:
          "No surprise invoices. Flat rates for the common jobs, an hourly rate for everything else, and I tell you which is which on the phone.",
        card: "Rate card",
        jobs: "Common jobs",
      },
    },
    owner: {
      portrait: "Portrait of",
      portraitBrief:
        "The owner in work clothes, outside a customer's front door",
      credentials: "Registered, insured and certified",
    },
    rates: {
      title: "Rates and terms",
      intro: "The same for every customer. Ask me anything that isn't here.",
      hourly: "Hourly rate",
      minimum: "Minimum charge",
      tripFee: "Trip fee",
      notes: "The fine print",
    },
    notOffered: {
      title: "What I don't do",
      intro:
        "Some jobs need a licensed specialist or a bigger crew. I'll tell you who to call.",
    },
    services: {
      title: "Price list",
      seeAll: "See the full price list",
      quote: "Ask",
      unlisted: hourly
        ? `Not on the list? Most small jobs are billed at ${hourly}.`
        : "Not on the list? Ask me. Most small jobs are something I do.",
      detail: {
        includes: "What the price covers",
        related: "Similar jobs",
        price: "Flat rate",
        book: "Ticket for this job",
        photoBrief: "before and after",
      },
    },
    works: {
      title: "Finished jobs",
      intro:
        "A few work orders I’ve closed out lately, with photos from the day.",
      seeAll: "See all my finished jobs",
      readStory: "Read the work order",
      serviceTitle: "Jobs like this I’ve done",
      areaTitle: "Jobs I’ve done nearby",
      play: "Play video",
    },
    blog: {
      title: "From my notebook",
      intro:
        "Tips and things I’ve learned on the job, written down between visits.",
      seeAll: "See the whole notebook",
      readMore: "Read the note",
      by: "Written by {author}",
      more: "More from my notebook",
    },
    reviews: {
      leave: "Leave me a review",
      punchList: {
        title: "Signed off by customers",
      },
      indexCards: {
        title: "In their words",
      },
      readMore: "Read more reviews",
      date: "on",
    },
    specials: {
      seeAll: "See the specials",
      title: "Specials",
      intro:
        "Mention the offer when you call or send your ticket. One per visit.",
      expires: "Good until",
      claim: "Claim by phone",
    },
    cta: {
      stamp: {
        title: "Got a list? Send it over.",
        intro:
          "Call or text me between jobs, or send a photo of what needs fixing. I'll get back to you the same day.",
      },
      tearOff: {
        title: "Handy with the small stuff.",
        intro:
          "Doors that stick, holes in the wall, shelves to hang, flat-packs to build. Take a number.",
        tab: ownerFirstName ? `${ownerFirstName} ${phone}` : phone,
      },
    },
    areas: {
      title: city ? `Where I work around ${city}` : "Where I work",
      intro:
        "If your street isn't on the list, call anyway. I go a little further for a bigger list.",
      base: "Home base",
      mapTitle: `Map of the ${name} service area`,
      postalCodesCovered: "Postal codes:",
    },
    contact: {
      sendText: "Send a text",
      pickUp:
        "I'm usually on a job, so I may not pick up. Leave a message and I'll call back the same day.",
      email: "Email",
      calendar: "My calendar",
      hours: "Working hours",
      based: "Based in",
      mapTitle: `Map of where ${name} works`,
      message: "Or message me",
    },
    contactLinks: {
      call: "Call",
      text: "Text me",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Email me",
      whatsappMessage: ownerFirstName
        ? `Hi ${ownerFirstName}, I have a job for you: `
        : "Hi, I have a job for you: ",
    },
    faq: {
      title: "Questions people ask me",
      all: "All questions",
    },
    guarantees: {
      title: "My terms, in plain words",
      intro: "If I don't keep one of these, tell me and I'll make it right.",
    },
    process: {
      title: "How a job goes",
      steps: [
        {
          title: "You send a ticket",
          body: "Call, text or fill in the form. A photo of the problem helps me bring the right parts.",
        },
        {
          title: "I call you back",
          body: "The same day, with a price or a range, and the first open day on my calendar.",
        },
        {
          title: "I do the work",
          body: "On time, with drop cloths down. If something changes, you hear about it before I go on.",
        },
        {
          title: "We walk through it",
          body: "You check the work before I leave. I take the mess and the old parts with me.",
        },
      ],
    },
    form: {
      title: "Job ticket",
      name: "Your name",
      phone: "Phone",
      email: "Email",
      address: "Street address",
      postalCode: "Postal code",
      service: "What needs doing",
      choose: "Pick a job",
      list: "A list of small jobs",
      somethingElse: "Something else",
      date: "A day that suits you",
      window: {
        label: "Time of day",
        any: "Any time",
        morning: "Morning",
        afternoon: "Afternoon",
      },
      details: "Describe the job",
      smsConsent: "Text me to confirm the day and when I'm on my way.",
      submit: "Send the ticket",
      callback: `I call back the same day. Quicker? Call ${phone}.`,
      notification: {
        subject: `New job ticket – ${name} website`,
        from: `${name} website`,
      },
    },
    footer: {
      keep: "Keep this part.",
      work: "Work I do",
      area: "Where I work",
      credentials: "Credentials",
      allAreas: "All areas",
      rights: "All rights reserved.",
      privacy: "Privacy",
      sitemap: "Sitemap",
    },
  };
}
