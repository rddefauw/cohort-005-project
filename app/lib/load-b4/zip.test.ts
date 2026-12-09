import { describe, it, expect } from "vitest";
import { zip } from "./zip";

describe("zip", () => {
  it("pairs up arrays of equal length", () => {
    expect(zip([1, 2, 3], ["a", "b", "c"])).toEqual([
      [1, "a"],
      [2, "b"],
      [3, "c"],
    ]);
  });

  it("truncates to the shorter first array", () => {
    expect(zip([1, 2], ["a", "b", "c"])).toEqual([
      [1, "a"],
      [2, "b"],
    ]);
  });

  it("truncates to the shorter second array", () => {
    expect(zip([1, 2, 3], ["a"])).toEqual([[1, "a"]]);
  });

  it("returns an empty array when either input is empty", () => {
    expect(zip([], [1, 2])).toEqual([]);
    expect(zip([1, 2], [])).toEqual([]);
    expect(zip([], [])).toEqual([]);
  });

  it("preserves undefined and null elements", () => {
    expect(zip([undefined, null], [null, undefined])).toEqual([
      [undefined, null],
      [null, undefined],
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
