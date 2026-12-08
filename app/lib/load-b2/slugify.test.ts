import { describe, it, expect } from "vitest";
import { slugify } from "./slugify";

describe("slugify", () => {
  it("lowercases a single word", () => {
    expect(slugify("Hello")).toBe("hello");
  });

  it("joins words with dashes", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("collapses repeated whitespace into one dash", () => {
    expect(slugify("hello   big \t\n world")).toBe("hello-big-world");
  });

  it("trims leading and trailing separators", () => {
    expect(slugify("  hello world  ")).toBe("hello-world");
    expect(slugify("--hello--")).toBe("hello");
  });

  it("treats punctuation as a separator", () => {
    expect(slugify("Hello, World!")).toBe("hello-world");
    expect(slugify("foo_bar.baz")).toBe("foo-bar-baz");
  });

  it("keeps digits", () => {
    expect(slugify("Lesson 2: Intro to TS 5")).toBe("lesson-2-intro-to-ts-5");
  });

  it("keeps an already-slugified string unchanged", () => {
    expect(slugify("already-a-slug")).toBe("already-a-slug");
  });

  it("keeps non-ASCII letters", () => {
    expect(slugify("Café Über")).toBe("café-über");
  });

  it("returns an empty string for empty or separator-only input", () => {
    expect(slugify("")).toBe("");
    expect(slugify("   ")).toBe("");
    expect(slugify("!!! ---")).toBe("");
  });
});
