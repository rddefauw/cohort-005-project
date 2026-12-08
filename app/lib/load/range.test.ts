import { describe, it, expect } from "vitest";
import { range } from "./range";

describe("range", () => {
  it("returns integers from start up to end, exclusive", () => {
    expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
  });

  it("works with a non-zero start", () => {
    expect(range(3, 6)).toEqual([3, 4, 5]);
  });

  it("works with negative numbers", () => {
    expect(range(-2, 2)).toEqual([-2, -1, 0, 1]);
  });

  it("returns an empty array when start equals end", () => {
    expect(range(4, 4)).toEqual([]);
  });

  it("returns an empty array when start is greater than end", () => {
    expect(range(5, 2)).toEqual([]);
  });
});
