import { describe, expect, it } from "vitest";
import { newsletterSchema } from "@/schemas/newsletter";

describe("newsletterSchema", () => {
  it("accepts an ordinary address", () => {
    const result = newsletterSchema.safeParse({ email: "sam@example.org" });
    expect(result.success).toBe(true);
  });

  it("trims surrounding whitespace before validating", () => {
    const result = newsletterSchema.safeParse({ email: "  sam@example.org " });
    expect(result.success).toBe(true);
    expect(result.data?.email).toBe("sam@example.org");
  });

  it.each(["", "sam", "sam@", "@example.org", "sam@example"])(
    "rejects %j",
    (value) => {
      expect(newsletterSchema.safeParse({ email: value }).success).toBe(false);
    },
  );

  it("rejects an address beyond the RFC length ceiling", () => {
    const long = `${"a".repeat(250)}@example.org`;
    expect(newsletterSchema.safeParse({ email: long }).success).toBe(false);
  });
});
