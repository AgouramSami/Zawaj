import { describe, expect, it } from "vitest";
import { ageRangeBoundsSchema } from "@/lib/validators/age-range";

describe("ageRangeBoundsSchema", () => {
  it("rejette un minimum sous 18 ans", () => {
    const r = ageRangeBoundsSchema.safeParse({ min: 17, max: 30 });
    expect(r.success).toBe(false);
  });

  it("accepte 18 et plus", () => {
    const r = ageRangeBoundsSchema.safeParse({ min: 18, max: 45 });
    expect(r.success).toBe(true);
  });
});
