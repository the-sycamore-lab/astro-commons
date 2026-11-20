import path from "node:path";
import { parseArgs } from "node:util";

import { defaultRepository } from "./repository.ts";
import type { ThemeTemplate } from "./theme.ts";
import { UsageError } from "./usage-error.ts";

/** Reads the command line. Returns `undefined` when it asks for `--help`. Checks that need the theme come later, in `resolveTheme` and `resolveOptions`, once the repository is cloned. */
export function parseCommandLine(
  argv: readonly string[],
): CommandLine | undefined {
  const { values, positionals } = parseArgs({
    args: [...argv],
    options: optionSpecs,
    allowPositionals: true,
    strict: true,
  });
  if (values.help) {
    return undefined;
  }
  const directory = requireDirectory(positionals);
  return {
    directory,
    theme: requireValue("theme", values.theme),
    repository: values.repo ?? defaultRepository,
    ref: values.ref,
    packageName: values["package-name"] ?? toPackageName(directory),
    colorTheme: values["color-theme"],
    locales: values.locales,
    company: {
      name: requireValue("name", values.name),
      site: values.site === undefined ? undefined : readSite(values.site),
      phone: values.phone,
      email: values.email,
      city: values.city,
      region: values.region,
    },
  };
}

/** Checks the command line's theme against the themes the repository has. */
export function resolveTheme(
  commandLine: CommandLine,
  themes: readonly string[],
): string {
  if (!themes.includes(commandLine.theme)) {
    throw new UsageError(
      `Unknown theme "${commandLine.theme}". Pick one of: ${themes.join(", ")}.`,
    );
  }
  return commandLine.theme;
}

export function resolveOptions(
  commandLine: CommandLine,
  theme: ThemeTemplate,
): CreateOptions {
  return {
    directory: commandLine.directory,
    theme,
    packageName: commandLine.packageName,
    colorTheme: readColorTheme(theme, commandLine.colorTheme),
    locales: readLocales(theme, commandLine.locales),
    company: commandLine.company,
  };
}

export const help = `Create a client project from one of the themes in the astro-commons repository.

Usage:
  npm init @sycamore-lab/astro-template <directory> -- --theme <theme> --name <company> [options]

Clones the repository with git (your own GitHub access applies) and copies the theme's demo.

Options:
  --theme <theme>          Required. A theme in the repository, such as handyman-solo or home-studio
  --name <company>         Required. The client's company name
  --site <url>             The site's address, such as https://example.com
  --phone <number>         Phone number as displayed, such as (520) 555-0147
  --email <address>        Contact email
  --city <city>            City of the business
  --region <region>        State or region, such as AZ
  --locales <list>         Comma-separated languages to keep (default: all of the theme's)
  --color-theme <name>     One of the theme's color themes (default: the demo's)
  --package-name <name>    package.json name (default: from the directory)
  --repo <url>             Repository to clone (default: ${defaultRepository})
  --ref <branch-or-tag>    Branch or tag to copy from (default: the repository's default branch)
  -h, --help               Show this help
`;

export type CommandLine = {
  readonly directory: string;
  readonly theme: string;
  readonly repository: string;
  readonly ref: string | undefined;
  readonly packageName: string;
  readonly colorTheme: string | undefined;
  readonly locales: string | undefined;
  readonly company: CompanyDetails;
};

export type CreateOptions = {
  readonly directory: string;
  readonly theme: ThemeTemplate;
  readonly packageName: string;
  readonly colorTheme: string;
  /** The theme's default locale first. */
  readonly locales: readonly string[];
  readonly company: CompanyDetails;
};

export type CompanyDetails = {
  readonly name: string;
  readonly site: string | undefined;
  readonly phone: string | undefined;
  readonly email: string | undefined;
  readonly city: string | undefined;
  readonly region: string | undefined;
};

const optionSpecs = {
  theme: { type: "string" },
  name: { type: "string" },
  site: { type: "string" },
  phone: { type: "string" },
  email: { type: "string" },
  city: { type: "string" },
  region: { type: "string" },
  locales: { type: "string" },
  "color-theme": { type: "string" },
  "package-name": { type: "string" },
  repo: { type: "string" },
  ref: { type: "string" },
  help: { type: "boolean", short: "h" },
} as const;

function requireValue(flag: string, value: string | undefined): string {
  const trimmed = value?.trim();
  if (!trimmed) {
    throw new UsageError(`--${flag} is required.`);
  }
  return trimmed;
}

function requireDirectory(positionals: readonly string[]): string {
  const [directory, ...rest] = positionals;
  if (directory === undefined) {
    throw new UsageError("Name the directory to create the project in.");
  }
  if (rest.length > 0) {
    throw new UsageError(`Unexpected arguments: ${rest.join(" ")}.`);
  }
  return directory;
}

function readColorTheme(
  theme: ThemeTemplate,
  colorTheme: string | undefined,
): string {
  const [defaultColorTheme] = theme.colorThemes;
  if (colorTheme === undefined && defaultColorTheme !== undefined) {
    return defaultColorTheme;
  }
  if (colorTheme === undefined || !theme.colorThemes.includes(colorTheme)) {
    throw new UsageError(
      `${theme.name} has no color theme "${colorTheme}". Pick one of: ${theme.colorThemes.join(", ")}.`,
    );
  }
  return colorTheme;
}

function readLocales(
  theme: ThemeTemplate,
  list: string | undefined,
): readonly string[] {
  if (list === undefined) {
    return theme.locales;
  }
  const picked = list
    .split(",")
    .map((locale) => locale.trim().toLowerCase())
    .filter(Boolean);
  const unknown = picked.filter((locale) => !theme.locales.includes(locale));
  if (unknown.length > 0) {
    throw new UsageError(
      `${theme.name} has no ${unknown.join(", ")} wording. Pick from: ${theme.locales.join(", ")}.`,
    );
  }
  if (!picked.includes(theme.defaultLocale)) {
    throw new UsageError(
      `--locales must include the default locale, ${theme.defaultLocale}.`,
    );
  }
  return theme.locales.filter((locale) => picked.includes(locale));
}

function readSite(site: string): string {
  if (!URL.canParse(site)) {
    throw new UsageError(
      `--site must be a full URL, such as https://example.com (got "${site}").`,
    );
  }
  return new URL(site).origin;
}

function toPackageName(directory: string): string {
  const name = path
    .basename(path.resolve(directory))
    .toLowerCase()
    .replaceAll(/[^a-z0-9._-]+/gu, "-")
    .replaceAll(/^[-._]+|-+$/gu, "");
  return name || "client-site";
}
