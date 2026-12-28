import { describe, expect, it } from "vitest";

import { getNotFoundFile } from "./not-found-file";

describe(getNotFoundFile, () => {
  it.each([
    ["es/404/index.html", "es/404.html"],
    ["zh-hant/404/index.html", "zh-hant/404.html"],
    ["docs/v2/404/index.html", "docs/v2/404.html"],
  ])("moves %s to %s", (file, expected) => {
    expect(getNotFoundFile(dist(file))).toEqual(dist(expected));
  });

  it.each([
    "404.html",
    "es/404.html",
    "index.html",
    "es/index.html",
    "es/404/help/index.html",
    "es/1404/index.html",
    "es/404/index.html.br",
  ])("is undefined for %s", (file) => {
    expect(getNotFoundFile(dist(file))).toBeUndefined();
  });
});

function dist(file: string): URL {
  return new URL(file, "file:///site/dist/");
}
