import { describe, expect, it } from "vitest";

import { addressSchema } from "./address";

describe("addressSchema", () => {
  it("keeps address given in parts", () => {
    const address = { street: "345 Main St", city: "Burnaby", region: "BC" };
    expect(addressSchema.parse(address)).toEqual(address);
  });

  it("reads string as whole street", () => {
    expect(addressSchema.parse("12-345 Main St, Burnaby, BC V5H 0A1")).toEqual({
      street: "12-345 Main St, Burnaby, BC V5H 0A1",
    });
  });
});
