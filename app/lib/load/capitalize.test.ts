import { describe, it, expect } from "vitest";
import { capitalize } from "./capitalize";

describe("capitalize", () => {
  it("upper-cases the first letter", () => {
    expect(capitalize("hello")).toBe("Hello");
  });

  it("leaves the rest of the word unchanged", () => {
    expect(capitalize("hELLO")).toBe("HELLO");
  });

  it("returns an empty string unchanged", () => {
    expect(capitalize("")).toBe("");
  });

  it("handles a single character", () => {
    expect(capitalize("a")).toBe("A");
  });

  it("leaves an already capitalized word unchanged", () => {
    expect(capitalize("World")).toBe("World");
  });

  it("leaves a word starting with a non-letter unchanged", () => {
    expect(capitalize("1st")).toBe("1st");
  });
});
