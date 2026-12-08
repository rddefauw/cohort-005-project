import { describe, it, expect } from "vitest";
import { average } from "./average";

describe("average", () => {
  it("returns 0 for an empty array", () => {
    expect(average([])).toBe(0);
  });

  it("returns the single value for a one-element array", () => {
    expect(average([7])).toBe(7);
  });

  it("returns the mean of positive integers", () => {
    expect(average([1, 2, 3, 4])).toBe(2.5);
  });

  it("handles negative numbers", () => {
    expect(average([-4, 2, -1])).toBe(-1);
  });

  it("handles decimals", () => {
    expect(average([0.1, 0.2, 0.3])).toBeCloseTo(0.2);
  });

  it("does not mutate the input", () => {
    const input = [3, 1, 2];
    average(input);
    expect(input).toEqual([3, 1, 2]);
  });
});
