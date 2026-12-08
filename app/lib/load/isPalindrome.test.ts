import { describe, it, expect } from "vitest";
import { isPalindrome } from "./isPalindrome";

describe("isPalindrome", () => {
  it("returns true for a simple palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });

  it("returns false for a non-palindrome", () => {
    expect(isPalindrome("hello")).toBe(false);
  });

  it("ignores case", () => {
    expect(isPalindrome("RaceCar")).toBe(true);
  });

  it("ignores spaces and punctuation", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama!")).toBe(true);
    expect(isPalindrome("Was it a car or a cat I saw?")).toBe(true);
  });

  it("ignores digits and other non-letters", () => {
    expect(isPalindrome("ab1c2ba")).toBe(true);
    expect(isPalindrome("ab1c2da")).toBe(false);
    expect(isPalindrome("a1b2b3a")).toBe(true);
  });

  it("treats strings with no letters as palindromes", () => {
    expect(isPalindrome("")).toBe(true);
    expect(isPalindrome("123 !?")).toBe(true);
  });

  it("handles single letters", () => {
    expect(isPalindrome("x")).toBe(true);
  });

  it("handles non-ASCII letters", () => {
    expect(isPalindrome("Ésé")).toBe(true);
    expect(isPalindrome("été!e")).toBe(false);
    expect(isPalindrome("été")).toBe(true);
  });
});
