import { describe, it, expect } from "vitest";
import { zip } from "./zip";

describe("zip", () => {
  it("pairs elements of equal-length arrays", () => {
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

  it("does not mutate the inputs", () => {
    const a = [1, 2];
    const b = ["x", "y", "z"];
    zip(a, b);
    expect(a).toEqual([1, 2]);
    expect(b).toEqual(["x", "y", "z"]);
  });

  it("preserves undefined elements within range", () => {
    expect(zip([undefined, 1], [2, undefined])).toEqual([
      [undefined, 2],
      [1, undefined],
    ]);
  });
});
