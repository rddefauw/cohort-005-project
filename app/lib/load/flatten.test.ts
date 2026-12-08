import { describe, it, expect } from "vitest";
import { flatten } from "./flatten";

describe("flatten", () => {
  it("returns an empty array for empty input", () => {
    expect(flatten([])).toEqual([]);
  });

  it("flattens one level of nested arrays", () => {
    expect(flatten([[1, 2], [3], [4, 5]])).toEqual([1, 2, 3, 4, 5]);
  });

  it("keeps non-array elements as-is", () => {
    expect(flatten([1, [2, 3], 4])).toEqual([1, 2, 3, 4]);
  });

  it("drops empty nested arrays", () => {
    expect(flatten([[], [1], []])).toEqual([1]);
  });

  it("only flattens one level deep", () => {
    expect(flatten<number | number[]>([[1, [2, 3]], [4]])).toEqual([
      1,
      [2, 3],
      4,
    ]);
  });

  it("does not mutate the input", () => {
    const input = [[1], [2]];
    flatten(input);
    expect(input).toEqual([[1], [2]]);
  });
});
