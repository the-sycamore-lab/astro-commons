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
  const ref = commandLine.ref === undefined ? "" : ` at ${commandLine.ref}`;
  process.stdout.write(`Cloning ${commandLine.repository}${ref}…\n`);
  await cloneRepository(commandLine.repository, commandLine.ref, repoDir).catch(
    (error: unknown) => {
      throw new UsageError(
        `Could not clone ${commandLine.repository}${ref}. It needs git, and access to the repository.\n${gitMessage(error)}`,
      );
    },
  );
  const theme = resolveTheme(commandLine, await listThemes(repoDir));
  await checkoutTheme(repoDir, theme);
  return resolveOptions(commandLine, await describeTheme(repoDir, theme));
}

function formatNextSteps(options: CreateOptions): string {
  const relative =
    path.relative(process.cwd(), path.resolve(options.directory)) || ".";
  return [
    `Created ${options.company.name} from ${options.theme.name} (${options.colorTheme}) in ${relative}, in ${options.locales.join(", ")}.`,
    "",
    "Next:",
    `  cd ${relative}`,
    "  npm install",
    "  npm run dev",
    "",
    "Then fill in src/content/<locale>/ and the pages in src/pages/: they still hold the demo's wording.",
    "",
  ].join("\n");
}

function gitMessage(error: unknown): string {
  if (error instanceof Error && "stderr" in error) {
    return String(error.stderr).trim();
  }
  return String(error);
}

function isParseArgsError(error: unknown): error is Error {
  return (
    error instanceof Error &&
    "code" in error &&
    typeof error.code === "string" &&
    error.code.startsWith("ERR_PARSE_ARGS_")
  );
}
