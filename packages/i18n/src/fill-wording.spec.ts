import { describe, expect, it } from "vitest";

import { fillWording } from "./fill-wording";

describe("fillWording", () => {
  it("replaces each placeholder with its value", () => {
    expect(
      fillWording("{count} reviews on {platform}", {
        count: "3,260",
        platform: "Google",
      }),
    ).toBe("3,260 reviews on Google");
  });

  it("leaves a placeholder without a value as written", () => {
    expect(fillWording("Ask about {topic}", {})).toBe("Ask about {topic}");
  });
});
