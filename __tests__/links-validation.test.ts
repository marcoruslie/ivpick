import { describe, it, expect } from "vitest";
import { linkSchema } from "@/features/links/validation";

const valid = {
  title: "Cool Headphones",
  affiliate_url: "https://s.shopee.co.id/abc",
  description: "Great sound",
  image_url: "https://example.com/img.jpg",
  category: "Electronics",
};

describe("linkSchema", () => {
  it("accepts a valid link", () => {
    expect(linkSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an empty title", () => {
    expect(linkSchema.safeParse({ ...valid, title: "" }).success).toBe(false);
  });
  it("rejects a non-URL affiliate_url", () => {
    expect(linkSchema.safeParse({ ...valid, affiliate_url: "not-a-url" }).success).toBe(false);
  });
  it("accepts an empty description and image_url", () => {
    expect(
      linkSchema.safeParse({ ...valid, description: "", image_url: "" }).success,
    ).toBe(true);
  });
  it("rejects an unknown category", () => {
    expect(linkSchema.safeParse({ ...valid, category: "Spaceships" }).success).toBe(false);
  });
});
