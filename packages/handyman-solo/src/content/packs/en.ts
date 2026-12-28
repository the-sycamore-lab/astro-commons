import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * English wording, for the company in the given locale: also the fallback for
 * languages the library doesn't ship. Written in the owner's first person.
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
    ownerName,
    firstName,
  } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "Services",
        specials: "Discounts",
        serviceAreas: "Where I work",
        reviews: "Reviews",
        about: "About me",
        faq: "Questions",
        contact: "Contact",
        home: "Home",
        works: "Past jobs",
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
    textMe: "Text me",
    textPhone: `Text ${phone}`,
    callPhone: `Call ${phone}`,
    callShort: "Call",
    textOrCall: "Text or call",
    bookOnline: "Book a time",
    requestService: "Send a request",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    photoPlaceholder: "Photo:",
    starsLabel: "out of 5 stars",
    availability: {
      updated: "Updated",
    },
    hero: {
      title: `Hi, I’m ${firstName}.`,
      titleNoOwner: `Hi, this is ${name}.`,
      intro: city
        ? `I work on homes around ${city}, and I work alone, so the person who answers your text is the person who shows up to fix it.`
        : "I work alone, so the person who answers your text is the person who shows up to fix it.",
      orCall: `or call ${phone}`,
      signoff: "Talk soon,",
      photoAlt: ownerName ? `Portrait of ${ownerName}` : `Portrait at ${name}`,
      photoBrief: "Head-and-shoulders portrait outdoors, natural light",
    },
    owner: {
      title: "A bit about me",
      credentials: "Licenses and training",
    },
    credentials: {
      title: "Licensed, insured, and I do every job myself",
      intro:
        "No subcontractors and no one you haven’t met. Here’s what you can check before I come over.",
      bonded: "Bonded",
      ratingCount: "{count} reviews on {platform}",
      ratingOn: "on {platform}",
      years: years ? `${years} years in business, since ${founded}` : "",
      memberOf: "Member of",
      promises: "Promised on every job",
    },
    promises: {
      title: "What I promise on every job",
      intro: "If I miss one of these, tell me and I’ll make it right.",
    },
    process: {
      title: "How it works",
      steps: [
        {
          title: "You text me",
          body: "Tell me what’s going on. A photo or a short video helps a lot.",
        },
        {
          title: "I reply with a rough price",
          body: "Usually within a few hours, along with the first day I can come.",
        },
        {
          title: "I come out and give you a firm price",
          body: "Before I start, in writing. It doesn’t change once you say yes.",
        },
        {
          title: "I fix it and clean up",
          body: "Then I show you what I did and text you the invoice.",
        },
      ],
    },
    services: {
      title: "What I do, and what it usually costs",
      seeAll: "All services and prices",
      usually: "Usually",
      priceOnSite: "Priced on site",
      note: "These are typical ranges, not quotes. I’ll give you a firm price before I start, and it won’t change.",
      detail: {
        price: "Typical price",
        signs: "When to call me",
        related: "Other things I do",
        textAbout: "Text me about this",
        textAboutBody:
          "Send a photo of the problem and I’ll tell you whether it’s something I can fix, and roughly what it’ll cost.",
        photoBrief: "in progress",
      },
    },
    works: {
      title: "Jobs I’ve done lately",
      intro:
        "A few notes from recent jobs, written up the evening after, with photos when I remembered to take them.",
      seeAll: "Every job I’ve written up",
      readStory: "Read my notes",
      serviceTitle: "Jobs like this I’ve done",
      areaTitle: "Jobs I’ve done nearby",
      play: "Play video",
    },
    blog: {
      title: "From my notebook",
      intro:
        "Things I find myself explaining on jobs, written down so you have them before you need me.",
      seeAll: "Everything I’ve written",
      readMore: "Read the rest",
      by: "Written by {author}",
      more: "More from my notebook",
    },
    reviews: {
      title: "In their words",
      listTitle: "Every review so far",
      summary: rating
        ? [
            `${rating} out of 5`,
            reviewCount && `from ${reviewCount} reviews`,
            reviewSource && `on ${reviewSource}`,
          ]
            .filter(Boolean)
            .join(" ") + "."
        : "",
      leave: "Leave me a review",
      readMore: "Read more reviews",
    },
    cta: {
      textCard: {
        title: "The quickest way to reach me is a text.",
        intro:
          "I’m usually under a sink when the phone rings. Texts I can answer between jobs, most of the time within an hour or two.",
        example: firstName
          ? `Hi ${firstName}, our kitchen sink drains really slowly. Photo attached. Any chance you could look at it this week?`
          : "Hi, our kitchen sink drains really slowly. Photo attached. Any chance you could look at it this week?",
        exampleLabel: "An example of a first text",
        titleNoText: "The quickest way to reach me is a call.",
        introNoText:
          "If I’m on a job I’ll call you back, usually within an hour or two.",
      },
      plain: {
        title: "Something not working the way it should?",
        intro: "Tell me about it. I’ll get back to you today.",
        textOrCall: "Text or call",
        call: "Call",
      },
    },
    specials: {
      title: "Small discounts",
      intro: "Just mention it when you text. One per visit.",
      expires: "Until",
    },
    areas: {
      title: "Where I work",
      intro: city
        ? `I stay close to ${city}, so you aren’t paying for my drive time.`
        : "I stay close to home, so you aren’t paying for my drive time.",
      mapTitle: `Map of the area ${name} covers`,
      postalCodesCovered: "Postal codes:",
    },
    contact: {
      textTitle: "Text",
      textBody:
        "Best for almost everything. Send a photo if you can, and I’ll reply between jobs.",
      callTitle: "Call",
      callBody:
        "If I can’t pick up, I’m with a customer. Leave a message and I’ll call you back.",
      emailTitle: "Email",
      emailBody: "For paperwork, invoices and anything that isn’t urgent.",
      hours: "When I work",
      base: "Where I’m based",
      mapTitle: `Map to ${name}`,
      formTitle: "Rather write it down?",
      formIntro: "Fill this in and I’ll text or call you back.",
      messageTitle: "Message",
      messageBody:
        "If you’d rather use an app, I answer there too, between jobs.",
    },
    contactLinks: {
      call: "Call",
      text: "Text",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Email",
      whatsappMessage: firstName
        ? `Hi ${firstName}, I found your website and I have a question.`
        : "Hi, I found your website and I have a question.",
    },
    faq: {
      title: "A few honest answers",
      all: "All questions",
    },
    footer: {
      signoff: "Thanks for reading this far.",
      signoffBody:
        "If something’s leaking, dripping or just not right, text me. I’d rather hear about it early.",
      reach: "Reach me",
      hours: "Hours",
      pages: "Pages",
      privacy: "Privacy",
    },
    form: {
      name: "Your name",
      phone: "Phone",
      email: "Email",
      address: "Street address",
      postalCode: "Postal code",
      service: "What do you need?",
      somethingElse: "Something else",
      details: "What’s going on?",
      textBack: "Text me back instead of calling",
      submit: "Send it",
      callback: `I reply within a few hours on workdays. If water is coming through the ceiling, call ${phone}.`,
      notification: {
        subject: `New request from the ${name} website`,
        from: `${name} website`,
      },
    },
  };
}
