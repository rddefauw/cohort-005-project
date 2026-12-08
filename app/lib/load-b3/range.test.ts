import { describe, it, expect } from "vitest";
import { range } from "./range";

describe("range", () => {
  it("returns integers from start up to end, exclusive", () => {
    expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
  });

  it("starts at a non-zero start", () => {
    expect(range(3, 6)).toEqual([3, 4, 5]);
  });

  it("works with negative bounds", () => {
    expect(range(-2, 2)).toEqual([-2, -1, 0, 1]);
  });

  it("returns a single element when end is start + 1", () => {
    expect(range(7, 8)).toEqual([7]);
  });

  it("returns an empty array when start equals end", () => {
    expect(range(4, 4)).toEqual([]);
  });

  it("returns an empty array when end is less than start", () => {
    expect(range(5, 1)).toEqual([]);
  });

  it("throws when a bound is not an integer", () => {
    expect(() => range(0.5, 3)).toThrow(RangeError);
    expect(() => range(0, Infinity)).toThrow(RangeError);
    expect(() => range(NaN, 3)).toThrow(RangeError);
  });
});
