import { describe, it, expect } from "vitest";
import { flatten } from "./flatten";

describe("flatten", () => {
  it("flattens an array of arrays", () => {
    expect(flatten([[1, 2], [3], [4, 5]])).toEqual([1, 2, 3, 4, 5]);
  });

  it("keeps non-array elements alongside flattened arrays", () => {
    expect(flatten([1, [2, 3], 4])).toEqual([1, 2, 3, 4]);
  });

  it("flattens only one level", () => {
    expect(flatten([[1, [2, [3]]], [4]])).toEqual([1, [2, [3]], 4]);
  });

  it("skips empty inner arrays", () => {
    expect(flatten([[], ["a"], []])).toEqual(["a"]);
  });

  it("returns an empty array for empty input", () => {
    expect(flatten([])).toEqual([]);
  });

  it("preserves order", () => {
    expect(flatten([["c", "a"], ["b"]])).toEqual(["c", "a", "b"]);
  });

  it("does not mutate the input", () => {
    const inner = [1, 2];
    const input = [inner, [3]];
    const result = flatten(input);
    expect(input).toEqual([[1, 2], [3]]);
    expect(inner).toEqual([1, 2]);
    expect(result).not.toBe(input);
  });
});
