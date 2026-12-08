import { describe, it, expect } from "vitest";
import { median } from "./median";

describe("median", () => {
  it("returns undefined for an empty array", () => {
    expect(median([])).toBeUndefined();
  });

  it("returns the only element of a single-element array", () => {
    expect(median([7])).toBe(7);
  });

  it("returns the middle value for an odd-length array", () => {
    expect(median([3, 1, 2])).toBe(2);
  });

  it("returns the mean of the two middle values for an even-length array", () => {
    expect(median([4, 1, 3, 2])).toBe(2.5);
  });

  it("sorts numerically rather than lexicographically", () => {
    expect(median([10, 9, 100])).toBe(10);
  });

  it("handles negative numbers and duplicates", () => {
    expect(median([-5, -1, -1, 3])).toBe(-1);
  });

  it("handles decimal values", () => {
    expect(median([0.5, 1.5])).toBe(1);
  });

  it("does not mutate the input array", () => {
    const input = [3, 1, 2];
    median(input);
    expect(input).toEqual([3, 1, 2]);
  });
});
