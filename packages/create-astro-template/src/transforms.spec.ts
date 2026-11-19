import { describe, expect, it } from "vitest";

import type { CompanyDetails } from "./options.ts";
import {
  phoneLink,
  replaceAllStrings,
  setAstroLocales,
  setAstroSite,
  setColorTheme,
  setCompanyDetails,
} from "./transforms.ts";

const config = `export default defineConfig({
  site: "https://example-plumbing.com",
  // Each locale other than English has its pages in src/pages/<locale>/.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
  },
  integrations: [handymanCorp()],
});
`;

const noDetails: CompanyDetails = {
  name: "Acme Plumbing",
  site: undefined,
  phone: undefined,
  email: undefined,
  city: undefined,
  region: undefined,
};

describe("setAstroLocales", () => {
  it("keeps the given locales", () => {
    expect(setAstroLocales(config, ["en", "es"])).toContain(
      'locales: ["en", "es"],',
    );
  });

  it("removes i18n and its comment for the default locale alone", () => {
    expect(setAstroLocales(config, ["en"])).toBe(`export default defineConfig({
  site: "https://example-plumbing.com",
  integrations: [handymanCorp()],
});
`);
  });
});

describe("setAstroSite", () => {
  it("replaces site", () => {
    expect(setAstroSite(config, "https://acme.com")).toContain(
      'site: "https://acme.com",',
    );
  });
});

describe("setColorTheme", () => {
  it("swaps the theme file", () => {
    const css = `@import "@sycamore-lab/astro-handyman-corp/styles";
@import "@sycamore-lab/astro-handyman-corp/styles/themes/livery.css";
`;
    expect(setColorTheme(css, "@sycamore-lab/astro-handyman-corp", "copper"))
      .toBe(`@import "@sycamore-lab/astro-handyman-corp/styles";
@import "@sycamore-lab/astro-handyman-corp/styles/themes/copper.css";
`);
  });
});

describe("setCompanyDetails", () => {
  const yaml = `# Comment kept
name: Fairwater Plumbing
contact:
  phone: (614) 555-0100
  phoneHref: tel:+16145550100
  email: hello@example.com
  address:
    city: Columbus
    region: OH
  mapEmbed: https://www.google.com/maps?q=Columbus&output=embed
`;

  it("sets the fields it has and keeps comments", () => {
    expect(
      setCompanyDetails(yaml, {
        name: "Acme Plumbing",
        site: undefined,
        phone: "(512) 555-0199",
        email: "hi@acme.com",
        city: "Austin",
        region: "TX",
      }),
    ).toBe(`# Comment kept
name: Acme Plumbing
contact:
  phone: (512) 555-0199
  phoneHref: tel:+15125550199
  email: hi@acme.com
  address:
    city: Austin
    region: TX
  mapEmbed: https://www.google.com/maps?q=Austin%2C%20TX&output=embed
`);
  });

  it("adds no field the file leaves out", () => {
    expect(
      setCompanyDetails(yaml, { ...noDetails, phone: "(512) 555-0199" }),
    ).not.toContain("sms");
  });

  it("leaves fields without a value as they are", () => {
    expect(setCompanyDetails(yaml, noDetails)).toBe(
      yaml.replace("Fairwater Plumbing", "Acme Plumbing"),
    );
  });
});

describe("phoneLink", () => {
  it("adds +1 to a 10-digit number", () => {
    expect(phoneLink("tel", "(512) 555-0199")).toBe("tel:+15125550199");
  });

  it("keeps an international number", () => {
    expect(phoneLink("sms", "+44 20 7946 0958")).toBe("sms:+442079460958");
  });
});

describe("replaceAllStrings", () => {
  it("replaces the longest match first", () => {
    const replacements = new Map([
      ["Dana", "Sam"],
      ["Dana Reyes Plumbing", "Acme Plumbing"],
    ]);
    expect(
      replaceAllStrings("Dana Reyes Plumbing, ask for Dana.", replacements),
    ).toBe("Acme Plumbing, ask for Sam.");
  });
});
