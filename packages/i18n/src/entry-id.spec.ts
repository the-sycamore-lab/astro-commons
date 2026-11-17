import { describe, expect, it } from "vitest";

import {
  destructureLocalizedId,
  getByLocale,
  getLocalizedId,
} from "./entry-id";

describe("getLocalizedId", () => {
  it("prefixes the id with the locale", () => {
    expect(getLocalizedId("es", "services/plumbing")).toBe(
      "es/services/plumbing",
    );
  });
});

describe("destructureLocalizedId", () => {
  it("splits the locale from the id", () => {
    expect(destructureLocalizedId("es/about")).toEqual({
      locale: "es",
      id: "about",
    });
  });

  it("keeps the slashes of the id", () => {
    expect(destructureLocalizedId("es/services/plumbing")).toEqual({
      locale: "es",
      id: "services/plumbing",
    });
  });

  it("reverses getLocalizedId", () => {
    const localizedId = getLocalizedId("pt-BR", "services/plumbing");

    expect(destructureLocalizedId(localizedId)).toEqual({
      locale: "pt-BR",
      id: "services/plumbing",
    });
  });
});

describe("getByLocale", () => {
  const entries = [
    { id: "en/about" },
    { id: "es/about" },
    { id: "es/services/plumbing" },
    { id: "es-MX/about" },
  ];

  it("keeps the entries of the locale", () => {
    expect(entries.filter(getByLocale("es"))).toEqual([
      { id: "es/about" },
      { id: "es/services/plumbing" },
    ]);
  });

  it("keeps the entry of the locale with the id", () => {
    expect(entries.filter(getByLocale("es", "about"))).toEqual([
      { id: "es/about" },
    ]);
  });

  it("keeps nothing when the locale has no entry with the id", () => {
    expect(entries.filter(getByLocale("en", "services/plumbing"))).toEqual([]);
  });
});
