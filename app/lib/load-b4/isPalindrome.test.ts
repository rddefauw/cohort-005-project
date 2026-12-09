import { describe, it, expect } from "vitest";
import { isPalindrome } from "./isPalindrome";

describe("isPalindrome", () => {
  it("recognises simple palindromes", () => {
    expect(isPalindrome("racecar")).toBe(true);
    expect(isPalindrome("abba")).toBe(true);
  });

  it("rejects non-palindromes", () => {
    expect(isPalindrome("hello")).toBe(false);
    expect(isPalindrome("ab")).toBe(false);
  });

  it("ignores case", () => {
    expect(isPalindrome("RaceCar")).toBe(true);
    expect(isPalindrome("Noon")).toBe(true);
  });

  it("ignores spaces and punctuation", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true);
    expect(isPalindrome("Was it a car or a cat I saw?")).toBe(true);
    expect(isPalindrome("No 'x' in Nixon")).toBe(true);
  });

  it("ignores digits and other non-letters", () => {
    expect(isPalindrome("ab12ba")).toBe(true);
    expect(isPalindrome("a1b2c")).toBe(false);
  });

  it("treats a single letter as a palindrome", () => {
    expect(isPalindrome("a")).toBe(true);
  });

  it("treats text with no letters as a palindrome", () => {
    expect(isPalindrome("")).toBe(true);
    expect(isPalindrome("  !? 123 ")).toBe(true);
  });

  it("handles non-ASCII letters", () => {
    expect(isPalindrome("Ésé")).toBe(true);
    expect(isPalindrome("Café")).toBe(false);
  });
});
