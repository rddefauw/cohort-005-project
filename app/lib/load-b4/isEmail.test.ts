import { describe, it, expect } from "vitest";
import { isEmail } from "./isEmail";

describe("isEmail", () => {
  it.each([
    "user@example.com",
    "first.last@example.co.uk",
    "user+tag@sub.example.org",
    "USER_123@Example.IO",
    "a@b.co",
    "o'neil@my-domain.com",
  ])("accepts %s", (value) => {
    expect(isEmail(value)).toBe(true);
  });

  it.each([
    "",
    "plainaddress",
    "@example.com",
    "user@",
    "user@example",
    "user@@example.com",
    "user@foo@example.com",
    ".user@example.com",
    "user.@example.com",
    "us..er@example.com",
    "user@.example.com",
    "user@example..com",
    "user@example.com.",
    "user@-example.com",
    "user@example-.com",
    "user@example.c",
    "user@example.123",
    "us er@example.com",
    " user@example.com",
    "user@example.com ",
    "user@exa_mple.com",
  ])("rejects %j", (value) => {
    expect(isEmail(value)).toBe(false);
  });

  it("rejects overly long local parts", () => {
    expect(isEmail(`${"a".repeat(65)}@example.com`)).toBe(false);
    expect(isEmail(`${"a".repeat(64)}@example.com`)).toBe(true);
  });

  it("rejects addresses longer than 254 characters", () => {
    const domain = `${"a".repeat(63)}.${"b".repeat(63)}.${"c".repeat(63)}.${"d".repeat(57)}.com`;
    expect(isEmail(`x@${domain}`)).toBe(false);
  });

  it("rejects non-string input", () => {
    expect(isEmail(undefined as unknown as string)).toBe(false);
    expect(isEmail(42 as unknown as string)).toBe(false);
  });
});
