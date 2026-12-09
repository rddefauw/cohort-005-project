import { describe, it, expect } from "vitest";
import { capitalize } from "./capitalize";

describe("capitalize", () => {
  it("upper-cases the first letter", () => {
    expect(capitalize("hello")).toBe("Hello");
  });

  it("leaves the rest of the word unchanged", () => {
    expect(capitalize("hELLO")).toBe("HELLO");
  });

  it("leaves an already capitalized word unchanged", () => {
    expect(capitalize("World")).toBe("World");
  });

  it("handles a single character", () => {
    expect(capitalize("a")).toBe("A");
  });

  it("returns an empty string for empty input", () => {
    expect(capitalize("")).toBe("");
  });

  it("leaves a leading non-letter unchanged", () => {
    expect(capitalize("1st")).toBe("1st");
    expect(capitalize(" hi")).toBe(" hi");
  });

  it("handles non-ASCII letters", () => {
    expect(capitalize("éclair")).toBe("Éclair");
  });

  it("does not split surrogate pairs", () => {
    expect(capitalize("😀abc")).toBe("😀abc");
    expect(capitalize("𐐨x")).toBe("𐐀x");
  });
});
