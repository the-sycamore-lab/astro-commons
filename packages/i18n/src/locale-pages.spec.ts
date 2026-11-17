import type { AstroConfig, IntegrationResolvedRoute } from "astro";
import { describe, expect, it } from "vitest";

import { findMissingPages } from "./locale-pages";

describe("findMissingPages", () => {
  it("finds nothing when every page exists in every locale", () => {
    const routes = pages("/", "/about", "/es", "/es/about");

    expect(findMissingPages(routes, i18n())).toEqual([]);
  });

  it("finds nothing without pages", () => {
    expect(findMissingPages([], i18n())).toEqual([]);
  });

  it("finds a page missing from another locale", () => {
    const routes = pages("/", "/about", "/es");

    expect(findMissingPages(routes, i18n())).toEqual(["/es/about"]);
  });

  it("finds a page missing from the default locale", () => {
    const routes = pages("/", "/es", "/es/about");

    expect(findMissingPages(routes, i18n())).toEqual(["/about"]);
  });

  it("finds a home page missing from another locale", () => {
    expect(findMissingPages(pages("/"), i18n())).toEqual(["/es"]);
  });

  it("finds a home page missing from the default locale", () => {
    expect(findMissingPages(pages("/es"), i18n())).toEqual(["/"]);
  });

  it("finds nested and dynamic pages", () => {
    const routes = pages("/services/plumbing", "/es/blog/[slug]");

    expect(findMissingPages(routes, i18n())).toEqual([
      "/es/services/plumbing",
      "/blog/[slug]",
    ]);
  });

  it("finds every locale a page is missing from", () => {
    const routes = pages("/about", "/es/contact");
    const config = i18n({ locales: ["en", "es", "fr"] });

    expect(findMissingPages(routes, config)).toEqual([
      "/es/about",
      "/fr/about",
      "/contact",
      "/fr/contact",
    ]);
  });

  it("matches the locale of a page whatever its case", () => {
    const routes = pages("/about", "/pt-br/about");
    const config = i18n({ locales: ["en", "pt-BR"] });

    expect(findMissingPages(routes, config)).toEqual([]);
  });

  it("uses the path of a locale that has its own path", () => {
    const routes = pages("/", "/about", "/french");
    const config = i18n({
      locales: ["en", { path: "french", codes: ["fr", "fr-CA"] }],
    });

    expect(findMissingPages(routes, config)).toEqual(["/french/about"]);
  });

  it("finds nothing on a site with one locale", () => {
    const routes = pages("/", "/about");

    expect(findMissingPages(routes, i18n({ locales: ["en"] }))).toEqual([]);
  });

  describe("when the default locale is prefixed", () => {
    const config = i18n({ prefixDefaultLocale: true });

    it("finds nothing when every page exists in every locale", () => {
      const routes = pages("/en", "/en/about", "/es", "/es/about");

      expect(findMissingPages(routes, config)).toEqual([]);
    });

    it("prefixes a page missing from the default locale", () => {
      const routes = pages("/es", "/es/about");

      expect(findMissingPages(routes, config)).toEqual(["/en", "/en/about"]);
    });
  });

  it.each(["/404", "/500"])(
    "ignores %s, which belongs to no locale",
    (pattern) => {
      expect(findMissingPages(pages(pattern), i18n())).toEqual([]);
    },
  );

  it.each(["endpoint", "redirect", "fallback"] as const)(
    "ignores a route of type %s",
    (type) => {
      const routes = [route({ pattern: "/about", type })];

      expect(findMissingPages(routes, i18n())).toEqual([]);
    },
  );

  it.each(["internal", "external"] as const)(
    "ignores a page of %s origin",
    (origin) => {
      const routes = [route({ pattern: "/about", origin })];

      expect(findMissingPages(routes, i18n())).toEqual([]);
    },
  );
});

type I18nConfig = NonNullable<AstroConfig["i18n"]>;

function i18n({
  locales = ["en", "es"],
  prefixDefaultLocale = false,
}: {
  locales?: I18nConfig["locales"];
  prefixDefaultLocale?: boolean;
} = {}): I18nConfig {
  return {
    defaultLocale: "en",
    locales,
    routing: {
      prefixDefaultLocale,
      redirectToDefaultLocale: false,
      fallbackType: "redirect",
    },
  };
}

function pages(...patterns: string[]): IntegrationResolvedRoute[] {
  return patterns.map((pattern) => route({ pattern }));
}

function route(
  route: Pick<IntegrationResolvedRoute, "pattern"> &
    Partial<IntegrationResolvedRoute>,
): IntegrationResolvedRoute {
  return {
    type: "page",
    origin: "project",
    entrypoint: `src/pages${route.pattern}.astro`,
    isPrerendered: true,
    params: [],
    pathname: route.pattern,
    segments: [],
    patternRegex: /^$/,
    fallbackRoutes: [],
    redirect: undefined,
    generate: () => route.pattern,
    ...route,
  };
}
