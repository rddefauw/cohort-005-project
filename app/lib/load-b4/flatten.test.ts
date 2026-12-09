import { describe, it, expect } from "vitest";
import { flatten } from "./flatten";

describe("flatten", () => {
  it("flattens an array of arrays", () => {
    expect(flatten([[1, 2], [3], [4, 5]])).toEqual([1, 2, 3, 4, 5]);
  });

  it("returns an empty array for empty input", () => {
    expect(flatten([])).toEqual([]);
  });

  it("drops empty inner arrays", () => {
    expect(flatten([[], [1], []])).toEqual([1]);
  });

  it("keeps non-array elements as-is", () => {
    expect(flatten([1, [2, 3], 4])).toEqual([1, 2, 3, 4]);
  });

  it("flattens only one level", () => {
    expect(flatten<number | number[]>([[1, [2, 3]], [4]])).toEqual([
      1,
      [2, 3],
      4,
    ]);
  });

  it("preserves order and works with non-number values", () => {
    expect(flatten([["a", "b"], ["c"]])).toEqual(["a", "b", "c"]);
  });

  it("does not mutate the input", () => {
    const input = [[1, 2], [3]];
    const result = flatten(input);
    expect(input).toEqual([[1, 2], [3]]);
    expect(result).not.toBe(input);
  });
});
