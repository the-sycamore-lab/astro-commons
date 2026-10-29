// Prints one table of Lighthouse category scores across every audited page and
// device, lowest first. Reads the manifest.json files `lhci upload` writes.
import { existsSync, readFileSync } from "node:fs";

const devices = ["mobile", "desktop"];
const categories = {
  Perf: "performance",
  A11y: "accessibility",
  BP: "best-practices",
  SEO: "seo",
};

/**
 * @typedef {{ url: string, isRepresentativeRun: boolean, summary: Record<string, number | null> }} ManifestEntry
 */

const rows = devices.flatMap((device) => {
  const path = `.lighthouseci/${device}/manifest.json`;
  if (!existsSync(path)) return [];
  /** @type {ManifestEntry[]} */
  const manifest = JSON.parse(readFileSync(path, "utf8"));
  return manifest
    .filter((entry) => entry.isRepresentativeRun)
    .map((entry) => {
      /** @type {Record<string, string | number | null>} */
      const row = {
        Page: new URL(entry.url).pathname.replace(/index\.html$/, ""),
        Device: device,
      };
      for (const [label, key] of Object.entries(categories)) {
        const score = entry.summary[key];
        row[label] = typeof score === "number" ? Math.round(score * 100) : null;
      }
      return row;
    });
});

if (rows.length === 0) {
  console.error("No Lighthouse reports found. Run `npm run lighthouse` first.");
  process.exit(1);
}

const lowest = new Map(
  rows.map((row) => [
    row,
    Math.min(
      ...Object.keys(categories).map((label) => {
        const score = row[label];
        return typeof score === "number" ? score : 0;
      }),
    ),
  ]),
);

rows.sort((a, b) => (lowest.get(a) ?? 0) - (lowest.get(b) ?? 0));
console.table(rows);
