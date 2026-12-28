import path from "node:path";
import { parseArgs } from "node:util";

import { defaultRepository } from "./repository.ts";
import type { ThemeTemplate } from "./theme.ts";
import { UsageError } from "./usage-error.ts";

/** Reads the command line. Returns `undefined` when it asks for `--help`. The theme is checked later, in `resolveTheme`, once the repository is cloned. */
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
  const name = requireValue("name", values.name);
  const directory = readDirectory(positionals, name);
  return {
    directory,
    name,
    packageName: toPackageName(path.basename(path.resolve(directory))),
    theme: requireValue("theme", values.theme),
    locales: readLocaleList(values.locales),
    blank: values.blank ?? false,
    repository: readRepository(values.repo),
    ref: values.ref,
  };
}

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
    name: commandLine.name,
    packageName: commandLine.packageName,
    theme,
    locales: resolveLocales(commandLine, theme),
    blank: commandLine.blank,
  };
}

export const help = `Create a client project from one of the themes in the astro-commons repository.

Usage:
  npm init @sycamore-lab/astro-template [directory] -- --name <company> --theme <theme> [--locales <list>] [--blank] [--repo <url>] [--ref <ref>]

Clones the repository with git (your own GitHub access applies) and copies the theme's demo.

Options:
  --name <company>         Required. The client's company name
  --theme <theme>          Required. A theme in the repository, such as handyman-solo or home-studio
  --locales <list>         Languages to keep, comma-separated, such as en or en,es (default: all the demo's)
  --blank                  Empty the demo's made-up reviews, team, specials, works, blog posts and about story
  --repo <url>             Repository to clone (default: ${defaultRepository})
  --ref <branch-or-tag>    Branch or tag to copy from (default: the repository's default branch)
  -h, --help               Show this help

The directory defaults to the company name in kebab case.
`;

export type CommandLine = {
  readonly directory: string;
  readonly name: string;
  readonly packageName: string;
  readonly theme: string;
  /** The languages asked for, or `undefined` for all the demo's. */
  readonly locales: readonly string[] | undefined;
  readonly blank: boolean;
  readonly repository: string;
  readonly ref: string | undefined;
};

export type CreateOptions = {
  readonly directory: string;
  /** The client's company name. */
  readonly name: string;
  readonly packageName: string;
  readonly theme: ThemeTemplate;
  /** The demo's languages to keep, in the demo's order. */
  readonly locales: readonly string[];
  /** Whether to empty the demo's made-up content. */
  readonly blank: boolean;
};

const optionSpecs = {
  name: { type: "string" },
  theme: { type: "string" },
  locales: { type: "string" },
  blank: { type: "boolean" },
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

function readDirectory(positionals: readonly string[], name: string): string {
  const [directory, ...rest] = positionals;
  if (rest.length > 0) {
    throw new UsageError(`Unexpected arguments: ${rest.join(" ")}.`);
  }
  return directory ?? toPackageName(name);
}

function readLocaleList(list: string | undefined): string[] | undefined {
  if (list === undefined) {
    return undefined;
  }
  const locales = list
    .split(",")
    .map((locale) => locale.trim().toLowerCase())
    .filter(Boolean);
  if (locales.length === 0) {
    throw new UsageError("--locales needs at least one language, such as en.");
  }
  return locales;
}

/** The pages of the default language are the ones outside a language folder, so it cannot be dropped. */
function resolveLocales(
  commandLine: CommandLine,
  { name, demo }: ThemeTemplate,
): readonly string[] {
  const asked = commandLine.locales;
  if (asked === undefined) {
    return demo.locales;
  }
  const unknown = asked.filter((locale) => !demo.locales.includes(locale));
  if (unknown.length > 0) {
    throw new UsageError(
      `The ${name} demo has no ${unknown.join(", ")}. Its languages are: ${demo.locales.join(", ")}.`,
    );
  }
  if (!asked.includes(demo.defaultLocale)) {
    throw new UsageError(
      `--locales must include ${demo.defaultLocale}, the language of the demo's pages outside a language folder.`,
    );
  }
  return demo.locales.filter((locale) => asked.includes(locale));
}

/** git would read a URL starting with "-" as an option. */
function readRepository(repository: string | undefined): string {
  if (repository === undefined) {
    return defaultRepository;
  }
  if (repository.startsWith("-")) {
    throw new UsageError(
      `--repo must be a repository URL (got "${repository}").`,
    );
  }
  return repository;
}

function toPackageName(name: string): string {
  const packageName = name
    .normalize("NFKD")
    .replaceAll(/\p{M}/gu, "")
    .toLowerCase()
    .replaceAll(/[^a-z0-9._-]+/gu, "-")
    .replaceAll(/^[-._]+|-+$/gu, "");
  return packageName || "client-site";
}
