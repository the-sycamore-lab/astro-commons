import { describe, expect, it } from "vitest";

import type { ProductData } from "./product";
import {
  assertProductCategories,
  countProductsByCategory,
  getEnquiryHref,
  pickRelatedProducts,
} from "./product-views";

describe(pickRelatedProducts, () => {
  it("uses related ids in order", () => {
    const product = mockProduct("a", { related: ["c", "b"] });
    const all = [product, mockProduct("b"), mockProduct("c")];
    expect(ids(pickRelatedProducts(product, all))).toEqual(["c", "b"]);
  });

  it("skips ids not in all", () => {
    const product = mockProduct("a", { related: ["missing", "b"] });
    const all = [product, mockProduct("b")];
    expect(ids(pickRelatedProducts(product, all))).toEqual(["b"]);
  });

  it("never returns product itself or duplicate", () => {
    const product = mockProduct("a", { related: ["a", "b", "b"] });
    const all = [product, mockProduct("b")];
    expect(ids(pickRelatedProducts(product, all))).toEqual(["b"]);
  });

  it("returns others in same category sorted by order without related", () => {
    const product = mockProduct("a", { category: "x" });
    const all = [
      product,
      mockProduct("b", { category: "x", order: 2 }),
      mockProduct("c", { category: "y", order: 0 }),
      mockProduct("d", { category: "x", order: 1 }),
    ];
    expect(ids(pickRelatedProducts(product, all))).toEqual(["d", "b"]);
  });

  it("stops at limit", () => {
    const product = mockProduct("a", { related: ["b", "c", "d"] });
    const all = [product, ...["b", "c", "d"].map((id) => mockProduct(id))];
    expect(ids(pickRelatedProducts(product, all, 2))).toEqual(["b", "c"]);
  });
});

describe(countProductsByCategory, () => {
  it("counts products per category", () => {
    const products = [
      mockProduct("a", { category: "x" }),
      mockProduct("b", { category: "x" }),
      mockProduct("c", { category: "y" }),
    ];
    expect(countProductsByCategory(products)).toEqual(
      new Map([
        ["x", 2],
        ["y", 1],
      ]),
    );
  });

  it("leaves out category without products", () => {
    const counts = countProductsByCategory([mockProduct("a")]);
    expect(counts.has("empty")).toBe(false);
  });
});

describe(assertProductCategories, () => {
  it("throws unknown category error naming product and category", () => {
    const products = [mockProduct("p1", { category: "nope" })];
    expect(() => {
      assertProductCategories(products, ["x"]);
    }).toThrow(/p1.*nope/);
  });

  it("does not throw error when all categories match", () => {
    const products = [mockProduct("p1", { category: "x" })];
    expect(() => {
      assertProductCategories(products, ["x", "y"]);
    }).not.toThrow();
  });
});

describe(getEnquiryHref, () => {
  it("encodes product title in query", () => {
    expect(getEnquiryHref("/enquiry/", "Tags & 標籤 #2/3")).toBe(
      "/enquiry/?product=Tags%20%26%20%E6%A8%99%E7%B1%A4%20%232%2F3",
    );
  });

  it("returns path without title", () => {
    expect(getEnquiryHref("/enquiry/")).toBe("/enquiry/");
  });
});

function mockProduct(
  id: string,
  data: Partial<ProductData> = {},
): { id: string; data: ProductData } {
  return {
    id,
    data: {
      title: id,
      summary: id,
      category: "x",
      images: [],
      highlights: [],
      specs: [],
      downloads: [],
      related: [],
      featured: false,
      order: 0,
      ...data,
    },
  };
}

function ids(products: readonly { id: string }[]): string[] {
  return products.map((product) => product.id);
}
