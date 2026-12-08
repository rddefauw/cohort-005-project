import { describe, it, expect } from "vitest";
import { average } from "./average";

describe("average", () => {
  it("returns 0 for an empty array", () => {
    expect(average([])).toBe(0);
  });

  it("returns the single value for a one-element array", () => {
    expect(average([7])).toBe(7);
  });

  it("returns the mean of several numbers", () => {
    expect(average([1, 2, 3, 4])).toBe(2.5);
  });

  it("handles negative numbers", () => {
    expect(average([-2, -4, 6])).toBe(0);
  });

  it("handles decimals", () => {
    expect(average([0.1, 0.2, 0.3])).toBeCloseTo(0.2);
  });
});
