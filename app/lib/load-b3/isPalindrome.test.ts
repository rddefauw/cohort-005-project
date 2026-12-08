import { describe, it, expect } from "vitest";
import { isPalindrome } from "./isPalindrome";

describe("isPalindrome", () => {
  it("recognises a simple palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });

  it("rejects a non-palindrome", () => {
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
    expect(isPalindrome("a1b2c3a")).toBe(false);
  });

  it("treats empty and letterless text as a palindrome", () => {
    expect(isPalindrome("")).toBe(true);
    expect(isPalindrome("123 !?")).toBe(true);
  });

  it("handles single letters", () => {
    expect(isPalindrome("x")).toBe(true);
  });

  it("handles non-ASCII letters", () => {
    expect(isPalindrome("Été")).toBe(true);
    expect(isPalindrome("étée")).toBe(false);
  });
});
