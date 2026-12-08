import { describe, it, expect } from "vitest";
import { uniq } from "./uniq";

describe("uniq", () => {
  it("returns an empty array for empty input", () => {
    expect(uniq([])).toEqual([]);
  });

  it("returns the same values when there are no duplicates", () => {
    expect(uniq([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it("drops repeated values, keeping first occurrences in order", () => {
    expect(uniq([3, 1, 3, 2, 1, 3])).toEqual([3, 1, 2]);
  });

  it("works with strings", () => {
    expect(uniq(["b", "a", "b", "c", "a"])).toEqual(["b", "a", "c"]);
  });

  it("does not treat values of different types as equal", () => {
    expect(uniq<unknown>([1, "1", 1, "1"])).toEqual([1, "1"]);
  });

  it("deduplicates NaN", () => {
    expect(uniq([NaN, 1, NaN])).toEqual([NaN, 1]);
  });

  it("compares objects by reference", () => {
    const a = { id: 1 };
    const b = { id: 1 };
    const result = uniq([a, b, a]);
    expect(result).toHaveLength(2);
    expect(result[0]).toBe(a);
    expect(result[1]).toBe(b);
  });

  it("does not mutate the input", () => {
    const input = [1, 1, 2];
    const result = uniq(input);
    expect(input).toEqual([1, 1, 2]);
    expect(result).not.toBe(input);
  });
});
