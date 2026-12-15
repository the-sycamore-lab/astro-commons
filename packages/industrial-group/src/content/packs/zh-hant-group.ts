import type { GroupPack } from "./group-pack";

/**
 * Traditional Chinese wording for what a group with several sites adds: the calls to
 * action, industries, locations, sales offices, history and equipment. Spread into the
 * locale's pack in ./zh-hant.ts.
 */
export function zhHantGroupText(): GroupPack {
  return {
    cta: {
      salesDesk: {
        // TODO: translate
        title: "Talk to the sales office for your region",
        // TODO: translate
        intro:
          "Every region has its own sales team, in its own time zone and language. Tell them the part and the volume, and they will quote.",
      },
      correspondence: {
        // TODO: translate
        title: "Write to us, or call",
        // TODO: translate
        writeTitle: "Write to us",
        // TODO: translate
        writeBody:
          "Send the part numbers, the volumes and the delivery country. A quote comes back within two business days.",
        // TODO: translate
        callTitle: "Call us",
        // TODO: translate
        callBody:
          "For a running programme, a delivery date or a question about a drawing.",
      },
    },
    industries: {
      // TODO: translate
      title: "Industries we serve",
      // TODO: translate
      intro:
        "The markets our parts go into, and what we make for each of them.",
      // TODO: translate
      seeAll: "All industries",
      // TODO: translate
      more: "{industry}: products and case studies",
      // TODO: translate
      products: "Products for this industry",
      // TODO: translate
      works: "Case studies",
    },
    locations: {
      // TODO: translate
      title: "Plants and offices",
      // TODO: translate
      intro:
        "Where we make, stock and sell, with what each site holds and where to find it.",
      // TODO: translate
      seeAll: "All locations",
      // TODO: translate
      site: "Site",
      // TODO: translate
      role: "Role",
      // TODO: translate
      address: "Address",
      // TODO: translate
      headcount: "People",
      // TODO: translate
      certificates: "Certificates",
      // TODO: translate
      coordinates: "Coordinates",
      // TODO: translate
      map: "{name} on a map",
      // TODO: translate
      position: "{latitude}, {longitude}",
    },
    sales: {
      // TODO: translate
      title: "Sales offices",
      // TODO: translate
      intro:
        "Talk to the team for your region first: they hold your prices, stock and delivery dates.",
      // TODO: translate
      phone: "Phone",
      // TODO: translate
      email: "Email",
    },
    timeline: {
      // TODO: translate
      title: "Our history",
      // TODO: translate
      intro: "",
    },
    equipment: {
      // TODO: translate
      title: "Lines and machines",
      // TODO: translate
      intro: "What runs in our plants.",
    },
  };
}
