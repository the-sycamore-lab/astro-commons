import { parseDocument, visit } from "yaml";

import { UsageError } from "./usage-error.ts";

/** Replaces every occurrence of each key with its value, longest key first so a name inside another isn't replaced twice. */
export function replaceAllStrings(
  text: string,
  replacements: ReadonlyMap<string, string>,
): string {
  const keys = [...replacements.keys()]
    .filter(Boolean)
    .toSorted((a, b) => b.length - a.length);
  if (keys.length === 0) {
    return text;
  }
  const pattern = new RegExp(keys.map(escapeRegExp).join("|"), "gu");
  return text.replace(pattern, (match) => replacements.get(match) ?? match);
}

/**
 * `replaceAllStrings` inside a YAML file's string values, so a replacement such as a name with `: ` in it
 * stays valid YAML. Keeps comments. Removes any key in `removeKeys` from the top-level map.
 */
export function replaceInYaml(
  yaml: string,
  replacements: ReadonlyMap<string, string>,
  removeKeys: readonly string[] = [],
): string {
  const document = parseDocument(yaml);
  visit(document, {
    Scalar(_key, node) {
      if (typeof node.value === "string") {
        node.value = replaceAllStrings(node.value, replacements);
      }
    },
  });
  for (const key of removeKeys) {
    document.delete(key);
  }
  if (document.errors.length > 0) {
    throw new UsageError(
      `Could not edit a YAML file: ${document.errors[0]?.message}`,
    );
  }
  return document.toString({ lineWidth: 0 });
}

/** `replaceAllStrings` for a Markdown or MDX page, through `replaceInYaml` for its frontmatter. */
export function replaceInMarkdown(
  markdown: string,
  replacements: ReadonlyMap<string, string>,
): string {
  const frontmatter = frontmatterPattern.exec(markdown);
  if (!frontmatter) {
    return replaceAllStrings(markdown, replacements);
  }
  const [whole, open = "", yaml = "", close = ""] = frontmatter;
  const body = markdown.slice(whole.length);
  const edited =
    replaceAllStrings(yaml, replacements) === yaml
      ? yaml
      : replaceInYaml(yaml, replacements);
  return `${open}${edited}${close}${replaceAllStrings(body, replacements)}`;
}

const frontmatterPattern = /^(---\r?\n)([\s\S]*?\r?\n)(---(?:\r?\n|$))/u;

function escapeRegExp(text: string): string {
  return text.replaceAll(/[.*+?^${}()|[\]\\]/gu, String.raw`\$&`);
}
