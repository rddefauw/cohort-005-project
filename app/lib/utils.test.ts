import { describe, it, expect } from "vitest";
import { abs, min, roundTo, sign, sum } from "./utils";

describe("sum", () => {
  it("adds two positive numbers", () => {
    expect(sum(2, 3)).toBe(5);
  });

  it("handles negative numbers", () => {
    expect(sum(-4, 1)).toBe(-3);
  });

  it("handles zero", () => {
    expect(sum(0, 0)).toBe(0);
  });

  it("adds decimals", () => {
    expect(sum(0.5, 0.25)).toBe(0.75);
  });
});

describe("abs", () => {
  it("returns positive numbers unchanged", () => {
    expect(abs(5)).toBe(5);
  });

  it("negates negative numbers", () => {
    expect(abs(-7)).toBe(7);
  });

  it("returns zero for zero", () => {
    expect(abs(0)).toBe(0);
    expect(abs(-0)).toBe(0);
  });

  it("handles decimals", () => {
    expect(abs(-2.5)).toBe(2.5);
  });
});

describe("sign", () => {
  it("returns 1 for positive numbers", () => {
    expect(sign(5)).toBe(1);
    expect(sign(0.001)).toBe(1);
    expect(sign(Infinity)).toBe(1);
  });

  it("returns -1 for negative numbers", () => {
    expect(sign(-5)).toBe(-1);
    expect(sign(-0.001)).toBe(-1);
    expect(sign(-Infinity)).toBe(-1);
  });

  it("returns 0 for zero, including -0", () => {
    expect(sign(0)).toBe(0);
    expect(sign(-0)).toBe(0);
  });

  it("returns 0 for NaN", () => {
    expect(sign(NaN)).toBe(0);
  });
});

describe("min", () => {
  it("returns the smaller of two positive numbers", () => {
    expect(min(2, 3)).toBe(2);
    expect(min(3, 2)).toBe(2);
  });

  it("handles negative numbers", () => {
    expect(min(-4, 1)).toBe(-4);
  });

  it("handles equal numbers", () => {
    expect(min(7, 7)).toBe(7);
  });

  it("handles decimals", () => {
    expect(min(0.5, 0.25)).toBe(0.25);
  });
});

describe("roundTo", () => {
  it("rounds to the given number of decimal places", () => {
    expect(roundTo(3.14159, 2)).toBe(3.14);
    expect(roundTo(3.14159, 4)).toBe(3.1416);
  });

  it("rounds to a whole number with zero digits", () => {
    expect(roundTo(2.4, 0)).toBe(2);
    expect(roundTo(2.5, 0)).toBe(3);
  });

  it("avoids binary floating-point rounding errors", () => {
    expect(roundTo(1.005, 2)).toBe(1.01);
    expect(roundTo(0.1 + 0.2, 2)).toBe(0.3);
  });

  it("rounds halves away from zero for negative numbers", () => {
    expect(roundTo(-2.5, 0)).toBe(-3);
    expect(roundTo(-1.005, 2)).toBe(-1.01);
    expect(roundTo(-3.14159, 2)).toBe(-3.14);
  });

  it("supports negative digits", () => {
    expect(roundTo(1234, -2)).toBe(1200);
    expect(roundTo(1250, -2)).toBe(1300);
  });

  it("handles numbers in exponential notation", () => {
    expect(roundTo(1.23456e-7, 9)).toBe(1.23e-7);
    expect(roundTo(1e21, 2)).toBe(1e21);
  });

  it("returns non-finite values unchanged", () => {
    expect(roundTo(NaN, 2)).toBeNaN();
    expect(roundTo(Infinity, 2)).toBe(Infinity);
    expect(roundTo(-Infinity, 2)).toBe(-Infinity);
  });

  it("throws for non-integer digits", () => {
    expect(() => roundTo(1.5, 1.5)).toThrow(RangeError);
  });
});
