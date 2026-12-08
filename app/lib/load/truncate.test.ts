import { describe, it, expect } from "vitest";
import { truncate } from "./truncate";

describe("truncate", () => {
  it("returns text unchanged when it fits", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });

  it("returns text unchanged when exactly the limit", () => {
    expect(truncate("hello", 5)).toBe("hello");
  });

  it("shortens long text and appends an ellipsis", () => {
    expect(truncate("hello world", 8)).toBe("hello w…");
  });

  it("keeps the result within the requested length", () => {
    expect(Array.from(truncate("a long sentence here", 10))).toHaveLength(10);
  });

  it("returns just the ellipsis for length 1", () => {
    expect(truncate("hello", 1)).toBe("…");
  });

  it("returns an empty string for length 0", () => {
    expect(truncate("hello", 0)).toBe("");
  });

  it("handles empty input", () => {
    expect(truncate("", 3)).toBe("");
  });

  it("does not split surrogate pairs", () => {
    expect(truncate("😀😀😀😀", 3)).toBe("😀😀…");
  });

  it("floors fractional lengths", () => {
    expect(truncate("hello world", 5.9)).toBe("hell…");
  });

  it("throws on negative or non-finite length", () => {
    expect(() => truncate("hello", -1)).toThrow(RangeError);
    expect(() => truncate("hello", NaN)).toThrow(RangeError);
  });
});
