import { describe, expect, it } from "vitest";

import type { TemplateManifest } from "./manifest.ts";
import { parseOptions } from "./options.ts";

const manifest: TemplateManifest = {
  themes: [
    {
      name: "handyman-solo",
      description: "One-person trade businesses.",
      library: "@sycamore-lab/astro-handyman-solo",
      colorThemes: ["ocotillo", "porchlight"],
      defaultLocale: "en",
      locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
      demo: {
        packageName: "handyman-solo-demo",
        companyName: "Dana Reyes Plumbing",
        site: "https://example-danareyesplumbing.com",
      },
    },
  ],
};

const required = ["acme-site", "--theme", "handyman-solo", "--name", "Acme"];

describe("parseOptions", () => {
  it("defaults to every locale and the first color theme", () => {
    const options = parseOptions(required, manifest);
    expect(options?.locales).toEqual(["en", "es", "zh-hant", "zh-hans", "pa"]);
    expect(options?.colorTheme).toBe("ocotillo");
    expect(options?.packageName).toBe("acme-site");
  });

  it("keeps locales in the theme's order", () => {
    const options = parseOptions(
      [...required, "--locales", "es, EN"],
      manifest,
    );
    expect(options?.locales).toEqual(["en", "es"]);
  });

  it("returns undefined for --help", () => {
    expect(parseOptions(["--help"], manifest)).toBeUndefined();
  });

  it("keeps only the origin of --site", () => {
    const options = parseOptions(
      [...required, "--site", "https://acme.com/"],
      manifest,
    );
    expect(options?.company.site).toBe("https://acme.com");
  });

  it.each([
    [["acme-site", "--name", "Acme"], /--theme is required/u],
    [["acme-site", "--theme", "nope", "--name", "Acme"], /Unknown theme/u],
    [["--theme", "handyman-solo", "--name", "Acme"], /directory/u],
    [["acme-site", "--theme", "handyman-solo"], /--name is required/u],
    [[...required, "--color-theme", "livery"], /no color theme "livery"/u],
    [[...required, "--locales", "es,fr"], /no fr wording/u],
    [[...required, "--locales", "es"], /must include the default locale/u],
    [[...required, "--site", "acme.com"], /full URL/u],
  ])("rejects %j", (argv, message) => {
    expect(() => parseOptions(argv, manifest)).toThrow(message);
  });
});
