import { describe, it, expect } from "vitest";
import {
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "@/features/auth/validation";

describe("loginSchema", () => {
  it("accepts a valid login", () => {
    expect(loginSchema.safeParse({ email: "a@b.com", password: "secret123" }).success).toBe(true);
  });
  it("rejects a bad email", () => {
    expect(loginSchema.safeParse({ email: "nope", password: "secret123" }).success).toBe(false);
  });
});

describe("registerSchema", () => {
  it("rejects mismatched passwords", () => {
    const r = registerSchema.safeParse({
      email: "a@b.com", password: "secret123", confirmPassword: "different",
    });
    expect(r.success).toBe(false);
  });
  it("accepts matching passwords", () => {
    const r = registerSchema.safeParse({
      email: "a@b.com", password: "secret123", confirmPassword: "secret123",
    });
    expect(r.success).toBe(true);
  });
});

describe("resetPasswordSchema", () => {
  it("rejects short passwords", () => {
    expect(
      resetPasswordSchema.safeParse({ password: "abc", confirmPassword: "abc" }).success,
    ).toBe(false);
  });
});
