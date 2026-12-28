import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * English wording, for the company in the given locale: also the fallback for
 * languages the library doesn't ship. Written in the studio's voice ("we").
 */
export async function en(locale: string): Promise<LocalePack> {
  const { name, city, email, duration } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        services: "Services",
        useCases: "Use cases",
        guides: "Guides",
        about: "About",
        faq: "Questions",
        contact: "Contact",
        book: "Book a call",
        home: "Home",
        works: "Work",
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
    startProject: "Start a project",
    bookCall: "Book a call",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    readMore: "Read more",
    photoPlaceholder: "Screenshot:",
    stars: "{score} out of 5 stars",
    hero: {
      title: "Websites and tools that help small businesses grow.",
      intro: city
        ? `${name} is a small studio in ${city}. We design websites, set up online stores and bookings, and help you get found, in plain language and at a fair price.`
        : `${name} is a small studio. We design websites, set up online stores and bookings, and help you get found, in plain language and at a fair price.`,
      servicesLabel: "What we do",
    },
    services: {
      title: "What we do",
      intro:
        "A few things, done properly. Every project starts with a conversation about your business, not a template.",
      seeAll: "All services",
      price: "Investment",
      timeline: "Timeline",
      detail: {
        deliverables: "What you get",
        related: "Other services",
        askTitle: "Is this what you need?",
        askBody:
          "Tell us a little about your business and we’ll tell you honestly whether this is the right place to start.",
      },
    },
    useCases: {
      title: "Built for businesses like yours",
      intro:
        "We’ve solved these problems before, so you don’t pay for us to learn on your project.",
      seeAll: "All use cases",
      detail: {
        features: "What we set up",
        service: "Part of",
        askTitle: "Sound like your business?",
        askBody:
          "Book a call and walk us through how you work today. We’ll sketch what could be simpler.",
      },
    },
    guides: {
      title: "Guides for our clients",
      intro:
        "Plain, step-by-step notes for the things every business owner ends up doing online. Free to use, whether you work with us or not.",
      seeAll: "All guides",
      updated: "Updated",
      detail: {
        more: "More guides",
        askTitle: "Rather we handle it?",
        askBody: "We do this for our clients as part of {service}.",
        askBodyNoService:
          "We do this for our clients every week. Tell us what you need.",
      },
    },
    works: {
      title: "Selected work",
      intro:
        "A few recent projects for local businesses: what they needed, what we built, and how it turned out.",
      seeAll: "All projects",
      readStory: "Read the project",
      serviceTitle: "Projects like this",
      play: "Play video",
    },
    blog: {
      title: "Notes from the studio",
      intro:
        "What we’re building, what we’ve learned and the odd opinion, written by the people who do the work.",
      seeAll: "All posts",
      readMore: "Read the post",
      by: "By {author}",
      more: "More notes from the studio",
    },
    process: {
      title: "How we work",
      intro: "Clear steps, a fixed price, and one person you can always reach.",
      steps: [
        {
          title: "Talk",
          body: "A short call about your business, your customers and what isn’t working.",
        },
        {
          title: "Plan",
          body: "A written proposal with scope, price and timeline. No surprises later.",
        },
        {
          title: "Build",
          body: "We design and build in the open, with a working preview you can click through every week.",
        },
        {
          title: "Launch and support",
          body: "We go live together, show you how to run it, and stay on call afterwards.",
        },
      ],
    },
    principles: {
      title: "What we believe",
      intro: "",
    },
    clients: {
      title: "Trusted by",
    },
    testimonials: {
      title: "From our clients",
    },
    credentials: {
      title: "Why clients trust us",
      reviewCount: "{count} reviews",
      platformLink: "Reviews on {platform}",
      experience: "Experience",
      years: "{years} years in business",
      certifications: "Certifications",
      affiliations: "Member of",
      insurance: "Insurance",
      bonded: "Bonded",
      license: "License",
      guarantees: "Our promises",
    },
    contactLinks: {
      title: "Or reach us directly",
      call: "Call",
      text: "Text",
      whatsapp: "WhatsApp",
      messenger: "Messenger",
      instagram: "Instagram",
      email: "Email",
      whatsappMessage: `Hi ${name}, I’d like to talk about a project.`,
    },
    cta: {
      band: {
        title: "Have a project in mind?",
        intro:
          "Tell us where you are and where you’d like to be. We’ll reply within one business day.",
      },
      split: {
        title: "Two ways to start",
        enquireTitle: "Write to us",
        enquireBody:
          "Send a few lines about your business and what you need. We’ll reply within one business day.",
        bookTitle: "Talk to us",
        bookBody: duration
          ? `Pick a time for a free call. It takes ${duration}, and there’s nothing to prepare.`
          : "Pick a time for a free call. No preparation needed.",
      },
    },
    faq: {
      title: "Common questions",
      all: "All questions",
    },
    contact: {
      formTitle: "Tell us about your project",
      formIntro:
        "A few lines is plenty. We read every message ourselves and reply within one business day.",
      emailTitle: "Email",
      phoneTitle: "Phone",
      studioTitle: "Studio",
      hoursTitle: "Hours",
      bookTitle: "Prefer to talk?",
      bookBody: duration
        ? `Book a free call at a time that suits you. It takes ${duration}.`
        : "Book a free call at a time that suits you.",
    },
    book: {
      expectTitle: "What to expect",
      expect: [
        {
          title: "A real conversation",
          body: "You’ll talk to the person who would work on your project, not a salesperson.",
        },
        {
          title: "Honest advice",
          body: "If a simpler or cheaper option fits better, including doing it yourself, we’ll say so.",
        },
        {
          title: "A clear next step",
          body: "If it’s a good fit, a written proposal follows within a few days.",
        },
      ],
      duration: "Length",
      chooseBody:
        "Our calendar opens in a new tab. Pick any open slot and you’ll get an invite with a video link.",
      choose: "Choose a time",
      schedulerTitle: `Book a call with ${name}`,
      noScheduler: `Email ${email} with a few times that suit you and we’ll send an invite.`,
    },
    footer: {
      statement: "Let’s build something useful.",
      studio: "Studio",
      pages: "Pages",
      guides: "Guides",
      social: "Elsewhere",
      privacy: "Privacy",
    },
    form: {
      name: "Your name",
      email: "Email",
      company: "Business name",
      website: "Current website, if any",
      service: "What do you need?",
      notSure: "Not sure yet",
      budget: "Budget",
      timeline: "Timeline",
      message: "Tell us about your business and the project",
      submit: "Send enquiry",
      reply:
        "We reply within one business day. Your details are only used to answer you.",
      notification: {
        subject: `New enquiry from the ${name} website`,
        from: `${name} website`,
      },
    },
  };
}
