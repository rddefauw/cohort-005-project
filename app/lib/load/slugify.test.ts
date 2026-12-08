import { describe, it, expect } from "vitest";
import { slugify } from "./slugify";

describe("slugify", () => {
  it("lowercases and joins words with dashes", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("collapses repeated whitespace", () => {
    expect(slugify("  Many   spaces\there  ")).toBe("many-spaces-here");
  });

  it("strips punctuation", () => {
    expect(slugify("What's new, React Router?")).toBe("what-s-new-react-router");
  });

  it("keeps digits", () => {
    expect(slugify("Lesson 10 Intro")).toBe("lesson-10-intro");
  });

  it("returns an empty string for empty or symbol-only input", () => {
    expect(slugify("")).toBe("");
    expect(slugify("!!!")).toBe("");
  });

  it("leaves an existing slug unchanged", () => {
    expect(slugify("already-a-slug")).toBe("already-a-slug");
  });
});
