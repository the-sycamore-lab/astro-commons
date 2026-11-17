// Validates every YAML file under src/ against the JSON schema its
// `# yaml-language-server: $schema=<path>` comment names, the same schema the
// editor uses. The schemas are the ones `astro sync` writes to
// .astro/collections/. A YAML file without that comment fails.
import { existsSync, globSync, readFileSync } from "node:fs";
import path from "node:path";

import type { ValidateFunction } from "ajv";
// ajv has no export map, so Node needs the file extension.
// eslint-disable-next-line import-x/extensions
import { Ajv2020 } from "ajv/dist/2020.js";
import { parse } from "yaml";

const schemaComment = /^#\s*yaml-language-server:\s*\$schema=(\S+)/m;

// Formats are not checked: a date collection field takes a plain YAML date
// (2026-08-14), which the generated schema describes as a "date-time" string.
const ajv = new Ajv2020({ allErrors: true, validateFormats: false });
const validators = new Map<string, ValidateFunction>();

const files = globSync("src/**/*.{yaml,yml}").sort();
const failures = files
  .map((file) => ({ file, problems: findProblems(file) }))
  .filter(({ problems }) => problems.length > 0);

for (const { file, problems } of failures) {
  console.error(file);
  for (const problem of problems) console.error(`  ${problem}`);
}
if (failures.length > 0) {
  console.error(`\n${failures.length} of ${files.length} YAML files failed.`);
  process.exit(1);
}
console.log(`${files.length} YAML files match their schema.`);

function findProblems(file: string): string[] {
  const source = readFileSync(file, "utf8");
  const schemaReference = schemaComment.exec(source)?.[1];
  if (!schemaReference) {
    return ["no `# yaml-language-server: $schema=` comment"];
  }
  const schemaPath = path.resolve(path.dirname(file), schemaReference);
  if (!existsSync(schemaPath)) return [`schema not found: ${schemaReference}`];

  try {
    return validate(parse(source), getValidator(schemaPath));
  } catch (error) {
    return [error instanceof Error ? error.message : String(error)];
  }
}

function validate(data: unknown, validator: ValidateFunction): string[] {
  if (validator(data)) return [];
  return (validator.errors ?? []).map(
    (error) => `${error.instancePath || "/"} ${error.message ?? ""}`,
  );
}

function getValidator(schemaPath: string): ValidateFunction {
  let validator = validators.get(schemaPath);
  if (!validator) {
    validator = ajv.compile(JSON.parse(readFileSync(schemaPath, "utf8")));
    validators.set(schemaPath, validator);
  }
  return validator;
}
