import { describe, expect, it } from "vitest";

import { mergeContent } from "./merge-content";

describe("mergeContent", () => {
  it("returns the localized data when nothing is shared", () => {
    expect(mergeContent(undefined, { name: "Acme" })).toEqual({ name: "Acme" });
  });

  it("adds shared keys the locale doesn't have", () => {
    const shared = { contact: { phone: "555-0100" } };

    expect(mergeContent(shared, { tagline: "Hola" })).toEqual({
      contact: { phone: "555-0100" },
      tagline: "Hola",
    });
  });

  it("prefers the locale's value", () => {
    expect(mergeContent({ greeting: "Hello" }, { greeting: "Hola" })).toEqual({
      greeting: "Hola",
    });
  });

  it("merges nested objects key by key", () => {
    const shared = {
      contact: { phone: "555-0100", address: { city: "Tucson" } },
    };
    const localized = { contact: { address: { country: "EE. UU." } } };

    expect(mergeContent(shared, localized)).toEqual({
      contact: {
        phone: "555-0100",
        address: { city: "Tucson", country: "EE. UU." },
      },
    });
  });

  it("takes a list whole from the locale", () => {
    const shared = { hours: [{ days: "Mon" }, { days: "Tue" }] };

    expect(mergeContent(shared, { hours: [{ days: "Lun" }] })).toEqual({
      hours: [{ days: "Lun" }],
    });
  });

  it("changes neither argument", () => {
    const shared = { contact: { phone: "555-0100" } };
    const localized = { contact: { email: "hola@example.com" } };

    mergeContent(shared, localized);

    expect(shared).toEqual({ contact: { phone: "555-0100" } });
    expect(localized).toEqual({ contact: { email: "hola@example.com" } });
  });
});
