import type { GroupPack } from "./group-pack";

/**
 * English wording for what a group with several sites adds: the calls to
 * action, industries, locations, sales offices, history and equipment. Spread into the
 * locale's pack in ./en.ts.
 */
export function enGroupText(): GroupPack {
  return {
    cta: {
      salesDesk: {
        title: "Talk to the sales office for your region",
        intro:
          "Every region has its own sales team, in its own time zone and language. Tell them the part and the volume, and they will quote.",
      },
      correspondence: {
        title: "Write to us, or call",
        writeTitle: "Write to us",
        writeBody:
          "Send the part numbers, the volumes and the delivery country. A quote comes back within two business days.",
        callTitle: "Call us",
        callBody:
          "For a running programme, a delivery date or a question about a drawing.",
      },
    },
    industries: {
      title: "Industries we serve",
      intro:
        "The markets our parts go into, and what we make for each of them.",
      seeAll: "All industries",
      more: "{industry}: products and case studies",
      products: "Products for this industry",
      works: "Case studies",
    },
    locations: {
      title: "Plants and offices",
      intro:
        "Where we make, stock and sell, with what each site holds and where to find it.",
      seeAll: "All locations",
      site: "Site",
      role: "Role",
      address: "Address",
      headcount: "People",
      certificates: "Certificates",
      coordinates: "Coordinates",
      map: "{name} on a map",
      position: "{latitude}, {longitude}",
    },
    sales: {
      title: "Sales offices",
      intro:
        "Talk to the team for your region first: they hold your prices, stock and delivery dates.",
      phone: "Phone",
      email: "Email",
    },
    timeline: {
      title: "Our history",
      intro: "",
    },
    equipment: {
      title: "Lines and machines",
      intro: "What runs in our plants.",
    },
  };
}
