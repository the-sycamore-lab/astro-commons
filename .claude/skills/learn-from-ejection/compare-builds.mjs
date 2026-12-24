#!/usr/bin/env node
// Compares two builds of a site page by page, for what a visitor gets: hashed asset names, scoped-style ids,
// inline styles and the order of classes are ignored. Pages that differ in the same way are reported once,
// with how many pages share the difference, so a change to the header reads as one difference, not as every page.
//
//   node .claude/skills/learn-from-ejection/compare-builds.mjs <baseline-dist> <new-dist> [groups-to-show]
//
// Exits with 1 when a page is missing from either side or any page differs, so read the groups: a difference is
// expected wherever a component now takes its classes from the theme.
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const [baselineDir, newDir, groupsToShow = "10"] = process.argv.slice(2);
if (!baselineDir || !newDir) {
  console.error("Usage: compare-builds.mjs <baseline-dist> <new-dist> [groups-to-show]");
  process.exit(2);
}

const listPages = (root) =>
  readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
    .map((entry) => relative(root, join(entry.parentPath, entry.name)));

/** A page as lines of tags and text, without what changes from build to build. */
const normalize = (html) =>
  html
    .replace(/\/_astro\/[^"')\s]+/g, "/_astro/…")
    .replace(/data-astro-cid-\w+/g, "data-astro-cid")
    .replace(/astro-\w{8}/g, "astro-…")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/g, "<style/>")
    .replace(/class="([^"]*)"/g, (_, classes) => `class="${classes.split(/\s+/).filter(Boolean).sort().join(" ")}"`)
    .replace(/>\s*</g, ">\n<")
    .split("\n");

/** The lines only one side has, in order: enough to see what changed without a full diff. */
const describeDifference = (before, after) => {
  const count = (lines) => lines.reduce((counts, line) => counts.set(line, (counts.get(line) ?? 0) + 1), new Map());
  const [beforeCounts, afterCounts] = [count(before), count(after)];
  const only = (lines, other, sign) => {
    const left = new Map(other);
    return lines.flatMap((line) => {
      const remaining = left.get(line) ?? 0;
      if (remaining > 0) {
        left.set(line, remaining - 1);
        return [];
      }
      return [`${sign} ${line}`];
    });
  };
  const lines = [...only(before, afterCounts, "-"), ...only(after, beforeCounts, "+")];
  // The same lines in another order leave nothing above.
  return lines.length > 0 ? lines.join("\n") : "(the same lines, in another order)";
};

const baselinePages = new Set(listPages(baselineDir));
const newPages = new Set(listPages(newDir));
const missing = [...baselinePages].filter((page) => !newPages.has(page)).sort();
const added = [...newPages].filter((page) => !baselinePages.has(page)).sort();
const shared = [...baselinePages].filter((page) => newPages.has(page)).sort();

const groups = new Map();
for (const page of shared) {
  const before = normalize(readFileSync(join(baselineDir, page), "utf8"));
  const after = normalize(readFileSync(join(newDir, page), "utf8"));
  if (before.join("\n") === after.join("\n")) continue;
  const difference = describeDifference(before, after);
  groups.set(difference, [...(groups.get(difference) ?? []), page]);
}
const differing = [...groups.values()].reduce((sum, pages) => sum + pages.length, 0);

console.log(`Pages only in the baseline: ${missing.length ? missing.join(", ") : "none"}`);
console.log(`Pages only in the new build: ${added.length ? added.join(", ") : "none"}`);
console.log(`Pages in both: ${shared.length}, differing: ${differing}, in ${groups.size} distinct way(s)`);

const sorted = [...groups].sort(([, a], [, b]) => b.length - a.length);
for (const [difference, pages] of sorted.slice(0, Number(groupsToShow))) {
  console.log(`\n=== ${pages.length} page(s), such as ${pages.slice(0, 3).join(", ")}`);
  console.log(difference.length > 4000 ? `${difference.slice(0, 4000)}\n…` : difference);
}
if (sorted.length > Number(groupsToShow)) {
  console.log(`\n… and ${sorted.length - Number(groupsToShow)} more way(s); pass a higher number to see them.`);
}

process.exit(missing.length + added.length + differing > 0 ? 1 : 0);
