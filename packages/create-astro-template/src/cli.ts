#!/usr/bin/env node
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { createProject, ensureEmpty } from "./create-project.ts";
import type { CommandLine, CreateOptions } from "./options.ts";
import {
  help,
  parseCommandLine,
  resolveOptions,
  resolveTheme,
} from "./options.ts";
import { checkoutTheme, cloneRepository, listThemes } from "./repository.ts";
import { describeTheme } from "./theme.ts";
import { UsageError } from "./usage-error.ts";

try {
  await main(process.argv.slice(2));
} catch (error) {
  if (!(error instanceof UsageError || isParseArgsError(error))) {
    throw error;
  }
  process.stderr.write(`${error.message}\nRun with --help for usage.\n`);
  process.exitCode = 1;
}

async function main(argv: readonly string[]): Promise<void> {
  const commandLine = parseCommandLine(argv);
  if (!commandLine) {
    process.stdout.write(help);
    return;
  }
  await ensureEmpty(path.resolve(commandLine.directory));
  process.stdout.write(
    `Cloning ${commandLine.repository}${formatRef(commandLine)}…\n`,
  );
  const options = await withClone(async (repoDir) => {
    const resolved = await readRepository(commandLine, repoDir);
    await createProject(resolved, repoDir);
    return resolved;
  });
  process.stdout.write(formatNextSteps(options));
}

async function withClone<T>(use: (repoDir: string) => Promise<T>): Promise<T> {
  const repoDir = await mkdtemp(path.join(tmpdir(), "create-astro-template-"));
  try {
    return await use(repoDir);
  } finally {
    await rm(repoDir, { recursive: true, force: true });
  }
}

async function readRepository(
  commandLine: CommandLine,
  repoDir: string,
): Promise<CreateOptions> {
  await cloneRepository(commandLine.repository, commandLine.ref, repoDir).catch(
    (error: unknown) => {
      throw new UsageError(
        `Could not clone ${commandLine.repository}${formatRef(commandLine)}. It needs git, and read access to the repository.\n${gitMessage(error)}`,
      );
    },
  );
  try {
    const theme = resolveTheme(commandLine, await listThemes(repoDir));
    await checkoutTheme(repoDir, theme);
    return resolveOptions(commandLine, await describeTheme(repoDir, theme));
  } catch (error) {
    if (error instanceof UsageError) {
      throw error;
    }
    throw new UsageError(
      `Could not read the theme from the clone.\n${gitMessage(error)}`,
    );
  }
}

function formatRef(commandLine: CommandLine): string {
  return commandLine.ref === undefined ? "" : ` at ${commandLine.ref}`;
}

function formatNextSteps(options: CreateOptions): string {
  const relative =
    path.relative(process.cwd(), path.resolve(options.directory)) || ".";
  return [
    `Created ${options.name} from the ${options.theme.name} demo in ${relative}.`,
    "",
    "Next:",
    `  cd ${relative}`,
    "  npm install",
    "  npm run run",
    "",
    `Languages: ${options.locales.join(", ")}.${options.blank ? " The demo's reviews, team, specials, works, blog posts and about story are emptied." : ""}`,
    "Then replace the demo's facts and wording: the site in astro.config.mjs, src/content/ and src/pages/ (see README.md).",
    "",
  ].join("\n");
}

/** git's own message, or why git could not run at all. */
function gitMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return String(error);
  }
  if ("code" in error && error.code === "ENOENT") {
    return "git is not installed, or not on the PATH.";
  }
  const stderr = "stderr" in error ? String(error.stderr).trim() : "";
  return stderr || error.message;
}

function isParseArgsError(error: unknown): error is Error {
  return (
    error instanceof Error &&
    "code" in error &&
    typeof error.code === "string" &&
    error.code.startsWith("ERR_PARSE_ARGS_")
  );
}
