import { describe, expect, it } from "vitest";

import { parseCommandLine, resolveTheme } from "./options.ts";
import { defaultRepository } from "./repository.ts";

const required = ["--name", "Acme Plumbing", "--theme", "handyman-solo"];

describe("parseCommandLine", () => {
  it("names the directory and package after the company by default", () => {
    const commandLine = parseCommandLine(required);
    expect(commandLine?.directory).toBe("acme-plumbing");
    expect(commandLine?.packageName).toBe("acme-plumbing");
  });

  it("takes the directory as the one positional argument", () => {
    const commandLine = parseCommandLine(["sites/Acme Site", ...required]);
    expect(commandLine?.directory).toBe("sites/Acme Site");
    expect(commandLine?.packageName).toBe("acme-site");
  });

  it("drops accents from the package name", () => {
    expect(
      parseCommandLine(["--name", "Café Ñu", "--theme", "home-studio"])
        ?.packageName,
    ).toBe("cafe-nu");
  });

  it("clones the default repository and branch unless told otherwise", () => {
    expect(parseCommandLine(required)).toMatchObject({
      repository: defaultRepository,
      ref: undefined,
    });
    expect(
      parseCommandLine([
        ...required,
        "--repo",
        "git@github.com:a/b.git",
        "--ref",
        "v1",
      ]),
    ).toMatchObject({ repository: "git@github.com:a/b.git", ref: "v1" });
  });

  it("returns undefined for --help", () => {
    expect(parseCommandLine(["--help"])).toBeUndefined();
  });

  it.each([
    [["--theme", "handyman-solo"], /--name is required/u],
    [["--name", "Acme"], /--theme is required/u],
    [["a", "b", ...required], /Unexpected arguments: b/u],
    [[...required, "--repo=--upload-pack=touch x"], /repository URL/u],
    [[...required, "--site", "https://acme.com"], /Unknown option '--site'/u],
  ])("rejects %j", (argv, message) => {
    expect(() => parseCommandLine(argv)).toThrow(message);
  });
});

describe("resolveTheme", () => {
  it("lists the repository's themes for an unknown one", () => {
    const commandLine = parseCommandLine(["--name", "Acme", "--theme", "nope"]);
    expect(() =>
      resolveTheme(commandLine!, ["handyman-corp", "home-studio"]),
    ).toThrow("Pick one of: handyman-corp, home-studio.");
  });
});
