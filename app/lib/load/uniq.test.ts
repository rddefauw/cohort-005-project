import { describe, it, expect } from "vitest";
import { uniq } from "./uniq";

describe("uniq", () => {
  it("returns an empty array for empty input", () => {
    expect(uniq([])).toEqual([]);
  });

  it("drops repeated values, keeping first occurrences in order", () => {
    expect(uniq([3, 1, 3, 2, 1, 4])).toEqual([3, 1, 2, 4]);
  });

  it("works with strings", () => {
    expect(uniq(["b", "a", "b", "c", "a"])).toEqual(["b", "a", "c"]);
  });

  it("leaves arrays without duplicates unchanged", () => {
    expect(uniq([1, 2, 3])).toEqual([1, 2, 3]);
  });

  it("does not mutate the input", () => {
    const input = [1, 1, 2];
    const result = uniq(input);
    expect(input).toEqual([1, 1, 2]);
    expect(result).not.toBe(input);
  });

  it("treats NaN as equal to itself", () => {
    expect(uniq([NaN, 1, NaN])).toEqual([NaN, 1]);
  });

  it("compares objects by reference", () => {
    const a = { id: 1 };
    const b = { id: 1 };
    expect(uniq([a, b, a])).toEqual([a, b]);
    expect(uniq([a, b, a])[1]).toBe(b);
  });
});
