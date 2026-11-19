#!/usr/bin/env node
import path from "node:path";
import { fileURLToPath } from "node:url";

import { createProject } from "./create-project.ts";
import { readManifest } from "./manifest.ts";
import type { CreateOptions } from "./options.ts";
import { formatHelp, parseOptions } from "./options.ts";
import { UsageError } from "./usage-error.ts";

const templatesDir = fileURLToPath(new URL("../templates", import.meta.url));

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
  const manifest = await readManifest(templatesDir);
  const options = parseOptions(argv, manifest);
  if (!options) {
    process.stdout.write(formatHelp(manifest));
    return;
  }
  await createProject(options, templatesDir);
  process.stdout.write(formatNextSteps(options));
}

function formatNextSteps(options: CreateOptions): string {
  const relative = path.relative(
    process.cwd(),
    path.resolve(options.directory),
  );
  return [
    `Created ${options.company.name} from ${options.theme.name} (${options.colorTheme}) in ${relative || "."}, in ${options.locales.join(", ")}.`,
    "",
    "Next:",
    `  cd ${relative || "."}`,
    "  npm install",
    "  npm run dev",
    "",
    "Then fill in src/content/<locale>/ and the pages in src/pages/: they still hold the demo's wording.",
    "",
  ].join("\n");
}

function isParseArgsError(error: unknown): error is Error {
  return (
    error instanceof Error &&
    "code" in error &&
    typeof error.code === "string" &&
    error.code.startsWith("ERR_PARSE_ARGS_")
  );
}
