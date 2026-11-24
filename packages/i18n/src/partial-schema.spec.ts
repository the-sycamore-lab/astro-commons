import { describe, expect, it } from "vitest";

import { withoutRequired } from "./partial-schema";

describe("withoutRequired", () => {
  it("requires no property at any depth", () => {
    const schema = {
      type: "object",
      properties: {
        name: { type: "string" },
        contact: {
          type: "object",
          properties: { phone: { type: "string" } },
          required: ["phone"],
        },
        hours: {
          type: "array",
          items: { type: "object", required: ["days"] },
        },
      },
      required: ["name", "contact"],
    };

    expect(withoutRequired(schema)).toEqual({
      type: "object",
      properties: {
        name: { type: "string" },
        contact: { type: "object", properties: { phone: { type: "string" } } },
        hours: { type: "array", items: { type: "object" } },
      },
    });
  });

  it("keeps a property named required", () => {
    const schema = {
      properties: { required: { type: "boolean" } },
      required: ["required"],
    };

    expect(withoutRequired(schema)).toEqual({
      properties: { required: { type: "boolean" } },
    });
  });
});
