import { format } from "prettier";
import { describe, expect, it } from "vitest";

import { formatJson } from "./format-json.ts";

// A new project runs `prettier --check`, which passes when Prettier would leave the file as it is.
async function prettierJson(text: string): Promise<string> {
  return format(text, { parser: "json" });
}

describe("formatJson", () => {
  it.each([
    ["short arrays on one line", { ignorePaths: ["package-lock.json"] }],
    ["nested objects", { engines: { node: ">=22.12.0" }, scripts: { a: "b" } }],
    [
      "an array that just fits",
      {
        words: [
          "alpha",
          "bravo",
          "charlie",
          "delta",
          "echo",
          "foxtrot",
          "golf",
        ],
      },
    ],
    [
      "an array one character too long",
      {
        words: [
          "alpha",
          "bravo",
          "charlie",
          "delta",
          "echo",
          "foxtrot",
          "golf1",
        ],
        b: 1,
      },
    ],
    [
      "the last property, which has no comma",
      {
        a: 1,
        words: ["alpha", "bravo", "charlie", "delta", "echo", "foxtrot1", "g"],
      },
    ],
    ["escaped strings", { regex: ["/[\\u0A00-\\u0A7F]+/gu"], empty: {} }],
  ])("passes prettier --check for %s", async (_label, value) => {
    const text = formatJson(value);
    expect(await prettierJson(text)).toBe(text);
    expect(JSON.parse(text)).toEqual(value);
  });

  it("leaves out undefined values", () => {
    expect(formatJson({ a: undefined, b: true })).toBe('{\n  "b": true\n}\n');
  });
});
