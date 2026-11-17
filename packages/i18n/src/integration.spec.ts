import type { AstroConfig } from "astro";
import { describe, expect, it } from "vitest";

import { sitemapI18n } from "./integration";

describe("sitemapI18n", () => {
  it("is undefined without `i18n`", () => {
    expect(sitemapI18n(undefined)).toBeUndefined();
  });

  it("is undefined on a site with one locale", () => {
    expect(sitemapI18n(i18n(["en"]))).toBeUndefined();
  });

  it("maps every locale to itself", () => {
    expect(sitemapI18n(i18n(["en", "es"]))).toEqual({
      defaultLocale: "en",
      locales: { en: "en", es: "es" },
    });
  });

  it("uses the path of a locale that has its own path", () => {
    const config = i18n(["en", { path: "french", codes: ["fr", "fr-CA"] }]);

    expect(sitemapI18n(config)).toEqual({
      defaultLocale: "en",
      locales: { en: "en", french: "french" },
    });
  });
});

type I18nConfig = NonNullable<AstroConfig["i18n"]>;

function i18n(locales: I18nConfig["locales"]): I18nConfig {
  return { defaultLocale: "en", locales, routing: "manual" };
}
