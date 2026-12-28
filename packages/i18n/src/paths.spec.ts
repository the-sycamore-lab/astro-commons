import { afterEach, describe, expect, it, vi } from "vitest";

import {
  defaultLocale,
  hasAlternates,
  locales,
  removeLocaleFromPath,
} from "./paths";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.doUnmock("astro:config/client");
  vi.resetModules();
});

describe("defaultLocale", () => {
  it("is the default locale of the Astro config", () => {
    expect(defaultLocale).toBe("en");
  });
});

describe("locales", () => {
  it("lists the path of every locale of the Astro config", () => {
    expect(locales).toEqual(["en", "es", "french"]);
  });
});

describe("removeLocaleFromPath", () => {
  it.each([
    ["/es/services/", "/services/"],
    ["/es/services/plumbing", "/services/plumbing"],
    ["/en/services/", "/services/"],
    ["/es/", "/"],
    ["/es", "/"],
  ])("removes the locale from %s", (pathname, expected) => {
    expect(removeLocaleFromPath(pathname)).toBe(expected);
  });

  it.each(["/", "/services/", "/services/es/", "/essential/", "/fr/services/"])(
    "leaves %s, which starts with no locale, as it is",
    (pathname) => {
      expect(removeLocaleFromPath(pathname)).toBe(pathname);
    },
  );

  it("matches the locale whatever its case", () => {
    expect(removeLocaleFromPath("/ES/services/")).toBe("/services/");
  });

  it("removes the path of a locale that has its own path", () => {
    expect(removeLocaleFromPath("/french/services/")).toBe("/services/");
  });

  it("keeps the codes of a locale that has its own path", () => {
    expect(removeLocaleFromPath("/fr-CA/services/")).toBe("/fr-CA/services/");
  });

  it.each(["/docs", "/docs/"])("removes the base %s", (base) => {
    vi.stubEnv("BASE_URL", base);

    expect(removeLocaleFromPath("/docs/es/services/")).toBe("/services/");
    expect(removeLocaleFromPath("/docs/services/")).toBe("/services/");
    expect(removeLocaleFromPath("/docs/es/")).toBe("/");
  });
});

describe("hasAlternates", () => {
  it.each(["/", "/about", "/es/about", "/blog/[slug]"])(
    "is true for %s on a site with several locales",
    (routePattern) => {
      expect(hasAlternates(routePattern)).toBe(true);
    },
  );

  it.each(["/404", "/500", "/es/404", "/french/500"])(
    "is false for %s, which no other locale has to have",
    (routePattern) => {
      expect(hasAlternates(routePattern)).toBe(false);
    },
  );

  it("is false on a site with one locale", async () => {
    mockLocales(["en"]);
    const paths = await import("./paths");

    expect(paths.hasAlternates("/about")).toBe(false);
  });
});

function mockLocales(locales: string[]): void {
  vi.doMock(
    import("astro:config/client"),
    async (importOriginal): Promise<AstroClientConfig> => {
      const config = await importOriginal();
      return { ...config, i18n: config.i18n && { ...config.i18n, locales } };
    },
  );
}

type AstroClientConfig = typeof import("astro:config/client");
