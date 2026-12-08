import { describe, it, expect } from "vitest";
import { isEmail } from "./isEmail";

describe("isEmail", () => {
  it.each([
    "user@example.com",
    "first.last@example.co.uk",
    "user+tag@sub.example.org",
    "a_b-c@my-domain.io",
    "UPPER@EXAMPLE.COM",
  ])("accepts %s", (email) => {
    expect(isEmail(email)).toBe(true);
  });

  it("ignores surrounding whitespace", () => {
    expect(isEmail("  user@example.com\n")).toBe(true);
  });

  it.each([
    "",
    "   ",
    "plainaddress",
    "@example.com",
    "user@",
    "user@example",
    "user@@example.com",
    "user@exa mple.com",
    "us er@example.com",
    ".user@example.com",
    "user.@example.com",
    "us..er@example.com",
    "user@-example.com",
    "user@example-.com",
    "user@example..com",
    "user@example.c",
    "user@example.123",
  ])("rejects %j", (text) => {
    expect(isEmail(text)).toBe(false);
  });

  it("rejects an overly long local part", () => {
    expect(isEmail(`${"a".repeat(65)}@example.com`)).toBe(false);
  });

  it("rejects an overly long address", () => {
    expect(isEmail(`user@${"a".repeat(250)}.com`)).toBe(false);
  });

  it("rejects non-string input", () => {
    expect(isEmail(undefined as unknown as string)).toBe(false);
    expect(isEmail(42 as unknown as string)).toBe(false);
  });
});
