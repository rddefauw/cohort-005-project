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
    "123@456.com",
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
    "user@example.com\n",
  ])("rejects %j", (value) => {
    expect(isEmail(value)).toBe(false);
  });

  it("enforces the 64-character local part limit", () => {
    expect(isEmail(`${"a".repeat(64)}@example.com`)).toBe(true);
    expect(isEmail(`${"a".repeat(65)}@example.com`)).toBe(false);
  });

  it("rejects domain labels longer than 63 characters", () => {
    expect(isEmail(`x@${"a".repeat(63)}.com`)).toBe(true);
    expect(isEmail(`x@${"a".repeat(64)}.com`)).toBe(false);
  });

  it("enforces the 254-character total length limit", () => {
    const domain = `${"a".repeat(63)}.${"b".repeat(63)}.${"c".repeat(63)}.${"d".repeat(56)}.com`;
    expect(`x@${domain}`).toHaveLength(254);
    expect(isEmail(`x@${domain}`)).toBe(true);
    expect(isEmail(`xy@${domain}`)).toBe(false);
  });

  it("rejects non-string input", () => {
    expect(isEmail(undefined as unknown as string)).toBe(false);
    expect(isEmail(null as unknown as string)).toBe(false);
    expect(isEmail(42 as unknown as string)).toBe(false);
  });
});
