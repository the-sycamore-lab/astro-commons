import { getCompanyFacts } from "./company-facts";
import type { LocalePack } from "./locale-pack";

/**
 * English wording, for the company in the given locale: also the fallback for
 * languages the library doesn't ship. Written in the manufacturer's voice
 * ("we").
 */
export async function en(locale: string): Promise<LocalePack> {
  const { name, city } = await getCompanyFacts(locale);
  return {
    nav: {
      links: {
        capabilities: "Capabilities",
        products: "Parts",
        quality: "Quality",
        customers: "Customers",
        works: "Projects",
        blog: "Shop notes",
        about: "About",
        faq: "Questions",
        contact: "Contact",
        enquiry: "Request a quote",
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
    enquire: "Request a quote",
    callPhone: "Call {phone}",
    drawingNumber: "Drawing {number}",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    photoPlaceholder: "Photo:",
    stars: "{score} out of 5 stars",
    hero: {
      title: "Parts made to your drawing.",
      intro: city
        ? `${name} machines and fabricates parts to print in ${city}, from the first article to the production run. Send the drawing and the quantity, and we quote.`
        : `${name} machines and fabricates parts to print, from the first article to the production run. Send the drawing and the quantity, and we quote.`,
      spec: {
        founded: "Established",
        location: "Plant",
        certified: "Certified",
        hours: "Open",
      },
    },
    products: {
      title: "Parts we make",
      intro:
        "Examples from each part family. Yours will be made to your own drawing.",
      seeAll: "All parts",
      count: "{count} example parts",
      countOne: "1 example part",
      featured: {
        title: "Recent parts",
        intro: "A few of the parts that run on our floor every month.",
      },
      detail: {
        sku: "Part number",
        highlights: "What it takes",
        specs: "Specifications",
        minimumOrder: "Minimum order",
        leadTime: "Lead time",
        downloads: "Downloads",
        related: "Related parts",
        enquire: "Request a quote for this part",
        showImage: "Show photo {number}",
      },
    },
    capabilities: {
      title: "What we can make",
      intro:
        "The processes, materials and tolerances we work to, under one roof.",
      seeAll: "All capabilities",
      processes: "Processes",
      materials: "Materials",
      tolerance: "Tolerance",
      capacity: "Capacity",
    },
    quality: {
      title: "Quality",
      intro:
        "The certificates we hold and how every part is checked before it ships.",
      certificates: "Certificates",
      number: "Certificate no.",
      issuer: "Issued by",
      validUntil: "Valid until",
      document: "{name} certificate (PDF)",
      inspection: "How we inspect",
      seeAll: "Our quality system",
    },
    customers: {
      title: "Who we make parts for",
      intro: "",
      seeAll: "All customers",
      otherGroup: "And also",
    },
    works: {
      title: "Projects",
      intro:
        "A few recent jobs: what the customer needed, what we made, and how it turned out.",
      seeAll: "All projects",
      readStory: "Read the project",
      productTitle: "Projects with this part",
      play: "Play video",
    },
    blog: {
      title: "Notes from the shop floor",
      intro:
        "What we are learning at the machines, written by the people who run them.",
      seeAll: "All notes",
      readMore: "Read the note",
      by: "By {author}",
      more: "More from the shop floor",
    },
    stats: {
      title: "In numbers",
    },
    strengths: {
      title: "Why buyers choose us",
      intro: "",
    },
    equipment: {
      title: "Machines on the floor",
      intro: "",
    },
    process: {
      title: "From drawing to delivery",
      intro: "",
    },
    testimonials: {
      title: "From our customers",
    },
    credentials: {
      title: "Why buyers trust us",
      reviewCount: "{count} reviews",
      platformLink: "Reviews on {platform}",
      experience: "Experience",
      years: "{years} years in business",
      certifications: "Certifications",
      affiliations: "Member of",
      insurance: "Insurance",
      bonded: "Bonded",
      license: "License",
      exportMarkets: "Ships to",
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
      whatsappMessage: `Hi ${name}, I’d like a quote on a part.`,
    },
    cta: {
      rfq: {
        title: "Send us the drawing.",
        intro:
          "A drawing or a model, the material and the quantity are enough. An engineer reads every request and quotes within two business days.",
      },
      twoView: {
        title: "Start a project",
        quoteTitle: "Request a quote",
        quoteBody:
          "Send a link to your drawings, the material and the quantity. We quote within two business days.",
        callTitle: "Talk to an engineer",
        callBody:
          "For a question about a design, a tolerance or a rush order, call us.",
      },
    },
    faq: {
      title: "Common questions",
      all: "All questions",
    },
    enquiry: {
      title: "Request a quote",
      intro:
        "The drawing, the material and the quantity are enough to start. An engineer reads every request and replies within two business days.",
    },
    contact: {
      addressTitle: "Plant",
      phoneTitle: "Phone",
      faxTitle: "Fax",
      emailTitle: "Email",
      hoursTitle: "Hours",
      mapTitle: `Map to ${name}`,
    },
    footer: {
      drawnBy: "Drawn by",
      company: "Company",
      pages: "Pages",
      social: "Elsewhere",
      privacy: "Privacy",
    },
    form: {
      name: "Your name",
      company: "Company",
      email: "Email",
      phone: "Phone",
      product: "Part",
      quantity: "Quantity",
      material: "Material",
      drawingsUrl: "Link to your drawings",
      drawingsHint:
        "A shared folder or a file transfer link to your drawings or models (PDF, STEP, DXF).",
      message: "Tell us about the part",
      submit: "Send request",
      reply:
        "We reply within two business days. Your details and drawings are only used to quote.",
      notification: {
        subject: `New quote request from the ${name} website`,
        from: `${name} website`,
      },
    },
  };
}
