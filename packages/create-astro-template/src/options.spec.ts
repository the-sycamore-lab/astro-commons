import { describe, expect, it } from "vitest";

import type { CreateOptions } from "./options.ts";
import { parseCommandLine, resolveOptions, resolveTheme } from "./options.ts";
import { defaultRepository } from "./repository.ts";
import type { ThemeTemplate } from "./theme.ts";

const theme: ThemeTemplate = {
  name: "handyman-solo",
  library: "@sycamore-lab/astro-handyman-solo",
  libraryVersion: "0.1.0",
  colorThemes: ["ocotillo", "porchlight"],
  defaultLocale: "en",
  locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
  demo: {
    packageName: "handyman-solo-demo",
    companyName: "Dana Reyes Plumbing",
    site: "https://example-danareyesplumbing.com",
  },
};

function parseOptions(argv: readonly string[]): CreateOptions | undefined {
  const commandLine = parseCommandLine(argv);
  if (!commandLine) {
    return undefined;
  }
  resolveTheme(commandLine, ["handyman-corp", "handyman-solo"]);
  return resolveOptions(commandLine, theme);
}

const required = ["acme-site", "--theme", "handyman-solo", "--name", "Acme"];

describe("parseOptions", () => {
  it("defaults to every locale and the first color theme", () => {
    const options = parseOptions(required);
    expect(options?.locales).toEqual(["en", "es", "zh-hant", "zh-hans", "pa"]);
    expect(options?.colorTheme).toBe("ocotillo");
    expect(options?.packageName).toBe("acme-site");
  });

  it("clones the default repository unless --repo is given", () => {
    expect(parseCommandLine(required)?.repository).toBe(defaultRepository);
    expect(
      parseCommandLine([...required, "--repo", "git@example.com:a/b.git"])
        ?.repository,
    ).toBe("git@example.com:a/b.git");
  });

  it("keeps locales in the theme's order", () => {
    const options = parseOptions([...required, "--locales", "es, EN"]);
    expect(options?.locales).toEqual(["en", "es"]);
  });

  it("returns undefined for --help", () => {
    expect(parseOptions(["--help"])).toBeUndefined();
  });

  it("keeps only the origin of --site", () => {
    const options = parseOptions([...required, "--site", "https://acme.com/"]);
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
    expect(() => parseOptions(argv)).toThrow(message);
  });
});
