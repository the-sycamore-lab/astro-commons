import { describe, expect, it } from "vitest";

import {
  getArticleJsonLd,
  getBreadcrumbJsonLd,
  getBusinessId,
  getBusinessJsonLd,
  getFaqPageJsonLd,
  getItemListJsonLd,
  getProductJsonLd,
  getServiceJsonLd,
  getWebSiteJsonLd,
  serializeJsonLd,
} from "./structured-data";

const businessId = "https://example.com/#business";

function roundTrip(data: Record<string, unknown>): unknown {
  return JSON.parse(serializeJsonLd(data));
}

describe("getBusinessId", () => {
  it("adds the fragment to the home URL", () => {
    expect(getBusinessId(new URL("https://example.com"))).toBe(businessId);
  });

  it("is undefined without a site", () => {
    expect(getBusinessId(undefined)).toBeUndefined();
  });
});

describe("getBusinessJsonLd", () => {
  it("leaves out everything unset", () => {
    expect(
      roundTrip(getBusinessJsonLd({ type: "Plumber", name: "Acme" })),
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "Plumber",
      name: "Acme",
    });
  });
});

describe("getBusinessJsonLd with every part set", () => {
  it("builds each of them", () => {
    const business = getBusinessJsonLd({
      id: businessId,
      type: "Plumber",
      name: "Acme",
      founded: 1987,
      founder: "Dana Reyes",
      address: { city: "Columbus", region: "OH" },
      geo: { latitude: 39.96, longitude: -83 },
      areaServed: ["Columbus", "Dublin"],
      rating: { score: 4.9, count: 12 },
      sameAs: ["https://facebook.com/acme"],
    });
    expect(roundTrip(business)).toEqual({
      "@context": "https://schema.org",
      "@type": "Plumber",
      "@id": businessId,
      name: "Acme",
      foundingDate: "1987",
      founder: { "@type": "Person", name: "Dana Reyes" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Columbus",
        addressRegion: "OH",
      },
      geo: { "@type": "GeoCoordinates", latitude: 39.96, longitude: -83 },
      areaServed: [
        { "@type": "Place", name: "Columbus" },
        { "@type": "Place", name: "Dublin" },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: 4.9,
        bestRating: 5,
        reviewCount: 12,
      },
      sameAs: ["https://facebook.com/acme"],
    });
  });
});

describe("getBusinessJsonLd rating", () => {
  it("is left out without a review count", () => {
    const business = getBusinessJsonLd({
      type: "Plumber",
      name: "Acme",
      rating: { score: 4.9 },
    });
    expect(business.aggregateRating).toBeUndefined();
  });
});

describe("getWebSiteJsonLd", () => {
  it("names the business as publisher", () => {
    const site = getWebSiteJsonLd({
      name: "Acme",
      url: "https://example.com/es/",
      locale: "es",
      businessId,
    });
    expect(roundTrip(site)).toEqual({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Acme",
      url: "https://example.com/es/",
      inLanguage: "es",
      publisher: { "@id": businessId },
    });
  });
});

describe("getBreadcrumbJsonLd", () => {
  it("numbers crumbs from one and keeps a crumb without a url", () => {
    const trail = getBreadcrumbJsonLd([
      { name: "Home", url: "https://example.com/" },
      { name: "Services" },
    ]);
    expect(roundTrip(trail)).toEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://example.com/",
        },
        { "@type": "ListItem", position: 2, name: "Services" },
      ],
    });
  });
});

describe("getServiceJsonLd", () => {
  it("points at the business and lists the areas", () => {
    const service = getServiceJsonLd({
      name: "Drain cleaning",
      businessId,
      areaServed: ["Columbus"],
    });
    expect(roundTrip(service)).toEqual({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Drain cleaning",
      provider: { "@id": businessId },
      areaServed: [{ "@type": "Place", name: "Columbus" }],
    });
  });

  it("leaves out areas when there are none", () => {
    const service = getServiceJsonLd({
      name: "Drain cleaning",
      areaServed: [],
    });
    expect(service.areaServed).toBeUndefined();
  });
});

describe("getFaqPageJsonLd", () => {
  it("turns each FAQ into a question with its answer", () => {
    const page = getFaqPageJsonLd([
      { question: "Open Sundays?", answer: "Yes." },
    ]);
    expect(page.mainEntity).toEqual([
      {
        "@type": "Question",
        name: "Open Sundays?",
        acceptedAnswer: { "@type": "Answer", text: "Yes." },
      },
    ]);
  });
});

describe("getArticleJsonLd", () => {
  it("dates the article and credits the business", () => {
    const article = getArticleJsonLd({
      headline: "Buying a domain",
      modified: new Date("2026-03-01T00:00:00Z"),
      businessId,
    });
    expect(roundTrip(article)).toEqual({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Buying a domain",
      dateModified: "2026-03-01T00:00:00.000Z",
      author: { "@id": businessId },
      publisher: { "@id": businessId },
    });
  });
});

describe("getProductJsonLd", () => {
  it("leaves out sku, image, brand and offers when unset", () => {
    const product = getProductJsonLd({
      name: "Tag",
      description: "A tag",
      url: "https://example.com/p/tag",
    });
    expect(roundTrip(product)).toEqual({
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Tag",
      description: "A tag",
      url: "https://example.com/p/tag",
    });
    expect(product).not.toHaveProperty("offers");
  });

  it("builds each optional part", () => {
    const product = getProductJsonLd({
      name: "Tag",
      description: "A tag",
      url: "https://example.com/p/tag",
      image: ["https://example.com/tag.jpg"],
      sku: "T-1",
      category: "Labels",
      brandId: businessId,
    });
    expect(roundTrip(product)).toMatchObject({
      image: ["https://example.com/tag.jpg"],
      sku: "T-1",
      category: "Labels",
      brand: { "@id": businessId },
    });
  });
});

describe("getItemListJsonLd", () => {
  it("positions items from 1", () => {
    expect(
      roundTrip(
        getItemListJsonLd([
          { name: "A", url: "https://example.com/a" },
          { name: "B", url: "https://example.com/b" },
        ]),
      ),
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "A",
          url: "https://example.com/a",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "B",
          url: "https://example.com/b",
        },
      ],
    });
  });
});

describe("getBusinessJsonLd fax", () => {
  it("adds faxNumber when set", () => {
    const business = getBusinessJsonLd({
      type: "Organization",
      name: "Acme",
      faxNumber: "+1 614 555 0100",
    });
    expect(roundTrip(business)).toMatchObject({
      faxNumber: "+1 614 555 0100",
    });
  });
});

describe("serializeJsonLd", () => {
  it("keeps content from closing the script element", () => {
    const text = serializeJsonLd({ name: "</script><script>alert(1)" });
    expect(text).not.toContain("<");
    expect(JSON.parse(text)).toEqual({ name: "</script><script>alert(1)" });
  });
});
