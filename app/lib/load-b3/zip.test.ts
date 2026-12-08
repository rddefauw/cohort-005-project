import { describe, it, expect } from "vitest";
import { zip } from "./zip";

describe("zip", () => {
  it("pairs arrays of equal length", () => {
    expect(zip([1, 2, 3], ["a", "b", "c"])).toEqual([
      [1, "a"],
      [2, "b"],
      [3, "c"],
    ]);
  });

  it("truncates to the shorter first array", () => {
    expect(zip([1], ["a", "b", "c"])).toEqual([[1, "a"]]);
  });

  it("truncates to the shorter second array", () => {
    expect(zip([1, 2, 3], ["a", "b"])).toEqual([
      [1, "a"],
      [2, "b"],
    ]);
  });

  it("returns an empty array when either input is empty", () => {
    expect(zip([], [1, 2])).toEqual([]);
    expect(zip([1, 2], [])).toEqual([]);
    expect(zip([], [])).toEqual([]);
  });

  it("keeps undefined elements that are within range", () => {
    expect(zip([undefined, 1], ["a", undefined])).toEqual([
      [undefined, "a"],
      [1, undefined],
    ]);
  });

  it("does not mutate the inputs", () => {
    const a = [1, 2, 3];
    const b = ["x", "y"];
    zip(a, b);
    expect(a).toEqual([1, 2, 3]);
    expect(b).toEqual(["x", "y"]);
  });
});
