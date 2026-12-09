import { describe, it, expect } from "vitest";
import { median } from "./median";

describe("median", () => {
  it("returns undefined for an empty array", () => {
    expect(median([])).toBeUndefined();
  });

  it("returns the only value for a single-element array", () => {
    expect(median([7])).toBe(7);
  });

  it("returns the middle value for an odd-length array", () => {
    expect(median([1, 2, 3])).toBe(2);
  });

  it("returns the mean of the two middle values for an even-length array", () => {
    expect(median([1, 2, 3, 4])).toBe(2.5);
  });

  it("sorts unsorted input numerically", () => {
    expect(median([10, 2, 33, 4, 5])).toBe(5);
    expect(median([100, 9, 20, 1])).toBe(14.5);
  });

  it("handles negatives, decimals and duplicates", () => {
    expect(median([-5, -1, -3])).toBe(-3);
    expect(median([0.5, 0.25])).toBe(0.375);
    expect(median([2, 2, 2, 9])).toBe(2);
  });

  it("does not mutate the input array", () => {
    const input = [3, 1, 2];
    median(input);
    expect(input).toEqual([3, 1, 2]);
  });
});
