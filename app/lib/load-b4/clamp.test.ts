import { describe, it, expect } from "vitest";
import { clamp } from "./clamp";

describe("clamp", () => {
  it("returns the value when it is within the range", () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it("returns min when the value is below the range", () => {
    expect(clamp(-3, 0, 10)).toBe(0);
  });

  it("returns max when the value is above the range", () => {
    expect(clamp(42, 0, 10)).toBe(10);
  });

  it("returns the bounds when the value equals them", () => {
    expect(clamp(0, 0, 10)).toBe(0);
    expect(clamp(10, 0, 10)).toBe(10);
  });

  it("works with negative ranges and decimals", () => {
    expect(clamp(-7.5, -5, -1)).toBe(-5);
    expect(clamp(0.25, 0, 0.5)).toBe(0.25);
  });

  it("returns the single value when min equals max", () => {
    expect(clamp(100, 3, 3)).toBe(3);
  });

  it("handles infinite values", () => {
    expect(clamp(Infinity, 0, 10)).toBe(10);
    expect(clamp(-Infinity, 0, 10)).toBe(0);
  });

  it("throws when min is greater than max", () => {
    expect(() => clamp(5, 10, 0)).toThrow(RangeError);
  });
});
