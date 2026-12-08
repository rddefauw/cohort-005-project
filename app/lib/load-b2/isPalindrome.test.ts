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
  });

  it("ignores spaces and punctuation", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama!")).toBe(true);
    expect(isPalindrome("Was it a car or a cat I saw?")).toBe(true);
  });

  it("ignores digits and other non-letters", () => {
    expect(isPalindrome("ab1c2ba")).toBe(true);
    expect(isPalindrome("12321abc")).toBe(false);
    expect(isPalindrome("a1b2b3a")).toBe(true);
  });

  it("handles non-ASCII letters", () => {
    expect(isPalindrome("Ésé")).toBe(true);
  });

  it("treats empty or letter-free text as a palindrome", () => {
    expect(isPalindrome("")).toBe(true);
    expect(isPalindrome("123 !?")).toBe(true);
    expect(isPalindrome("x")).toBe(true);
  });
});
