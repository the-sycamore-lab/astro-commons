import type { Document } from "yaml";
import { isMap, isSeq, parseDocument, visit, YAMLSeq } from "yaml";

import { UsageError } from "./usage-error.ts";

/**
 * Replaces every occurrence of each key with its value, longest key first so a name inside another isn't
 * replaced twice. A key inside a longer word is left alone: "Hollis" in "the Hollises", or in an email address.
 */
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
  const pattern = new RegExp(
    String.raw`(?<!${wordCharacter})(?:${keys.map(escapeRegExp).join("|")})(?!${wordCharacter})`,
    "gu",
  );
  return text.replace(pattern, (match) => replacements.get(match) ?? match);
}

/**
 * `replaceAllStrings` inside a YAML file's string values, so a replacement such as a name with `: ` in it
 * stays valid YAML. Keeps comments. Then applies `edits`.
 */
export function replaceInYaml(
  yaml: string,
  replacements: ReadonlyMap<string, string>,
  edits: YamlEdits = {},
): string {
  const document = parseDocument(yaml);
  visit(document, {
    Scalar(_key, node) {
      if (typeof node.value === "string") {
        node.value = replaceAllStrings(node.value, replacements);
      }
    },
  });
  applyEdits(document, edits);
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

export type YamlEdits = {
  /** Values by dotted key path, such as `logo.text`. A path the file doesn't have is left out. */
  readonly set?: ReadonlyMap<string, string>;
  /** Dotted key paths. A map this leaves empty is removed too. */
  readonly remove?: readonly string[];
};

function applyEdits(document: Document, edits: YamlEdits): void {
  for (const [key, value] of edits.set ?? []) {
    const keyPath = key.split(".");
    if (document.hasIn(keyPath)) {
      document.setIn(keyPath, value);
    }
  }
  for (const key of edits.remove ?? []) {
    deleteIn(document, key.split("."));
  }
}

function deleteIn(document: Document, keyPath: readonly string[]): void {
  // deleteIn throws for a path whose parent is missing.
  if (!document.hasIn(keyPath)) {
    return;
  }
  document.deleteIn(keyPath);
  const parentPath = keyPath.slice(0, -1);
  const parent: unknown = document.getIn(parentPath);
  if (parentPath.length > 0 && isMap(parent) && parent.items.length === 0) {
    deleteIn(document, parentPath);
  }
}

/**
 * Empties each of `keys` that holds a list, keeping the file's comments. A key that is absent, or holds anything
 * but a list, is left as it is: another theme's `stats` is a map of figures.
 */
export function emptyYamlKeys(yaml: string, keys: readonly string[]): string {
  const document = parseDocument(yaml);
  for (const key of keys) {
    if (isSeq(document.get(key))) {
      const empty = new YAMLSeq();
      empty.flow = true;
      document.set(key, empty);
    }
  }
  return document.toString({ lineWidth: 0 });
}

/** A Markdown or MDX page without its body: the frontmatter alone, or an MDX layout tag with no children. */
export function removeMarkdownBody(markdown: string): string {
  const frontmatter = frontmatterPattern.exec(markdown);
  if (frontmatter) {
    return frontmatter[0];
  }
  return markdown.replace(layoutChildrenPattern, ">$1");
}

/** Latin only: Chinese text sets a name directly against its own characters. */
const wordCharacter = String.raw`[\p{Script=Latin}\p{N}]`;

/** A layout's opening tag, written over several lines so it ends in a line of its own, up to its closing tag. */
const layoutChildrenPattern = /^>\n[\s\S]*?^(<\/[A-Z]\w*>)$/mu;

const frontmatterPattern = /^(---\r?\n)([\s\S]*?\r?\n)(---(?:\r?\n|$))/u;

function escapeRegExp(text: string): string {
  return text.replaceAll(/[.*+?^${}()|[\]\\]/gu, String.raw`\$&`);
}
