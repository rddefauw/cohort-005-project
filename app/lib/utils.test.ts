import { describe, it, expect } from "vitest";
import { abs, gcd, inverseLerp, isEven, isOdd, lcm, lerp, max, min, roundTo, sign, sum } from "./utils";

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

describe("max", () => {
  it("returns the larger of two positive numbers", () => {
    expect(max(2, 3)).toBe(3);
    expect(max(3, 2)).toBe(3);
  });

  it("handles negative numbers", () => {
    expect(max(-4, 1)).toBe(1);
    expect(max(-4, -1)).toBe(-1);
  });

  it("handles equal numbers", () => {
    expect(max(7, 7)).toBe(7);
  });

  it("handles decimals", () => {
    expect(max(0.5, 0.25)).toBe(0.5);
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

describe("isEven", () => {
  it("returns true for even integers", () => {
    expect(isEven(0)).toBe(true);
    expect(isEven(2)).toBe(true);
    expect(isEven(-4)).toBe(true);
  });

  it("returns false for odd integers", () => {
    expect(isEven(1)).toBe(false);
    expect(isEven(-3)).toBe(false);
  });

  it("returns false for non-integers, NaN and Infinity", () => {
    expect(isEven(2.5)).toBe(false);
    expect(isEven(NaN)).toBe(false);
    expect(isEven(Infinity)).toBe(false);
  });
});

describe("isOdd", () => {
  it("returns true for odd integers", () => {
    expect(isOdd(1)).toBe(true);
    expect(isOdd(7)).toBe(true);
    expect(isOdd(-3)).toBe(true);
  });

  it("returns false for even integers", () => {
    expect(isOdd(0)).toBe(false);
    expect(isOdd(-0)).toBe(false);
    expect(isOdd(2)).toBe(false);
    expect(isOdd(-4)).toBe(false);
  });

  it("returns false for non-integers, NaN and Infinity", () => {
    expect(isOdd(1.5)).toBe(false);
    expect(isOdd(NaN)).toBe(false);
    expect(isOdd(Infinity)).toBe(false);
    expect(isOdd(-Infinity)).toBe(false);
  });
});

describe("gcd", () => {
  it("finds the greatest common divisor of two positive integers", () => {
    expect(gcd(12, 18)).toBe(6);
    expect(gcd(18, 12)).toBe(6);
    expect(gcd(48, 180)).toBe(12);
  });

  it("returns 1 for coprime numbers", () => {
    expect(gcd(7, 13)).toBe(1);
  });

  it("returns the other number when one is zero", () => {
    expect(gcd(0, 5)).toBe(5);
    expect(gcd(5, 0)).toBe(5);
    expect(gcd(0, 0)).toBe(0);
  });

  it("returns a non-negative result for negative inputs", () => {
    expect(gcd(-12, 18)).toBe(6);
    expect(gcd(12, -18)).toBe(6);
    expect(gcd(-12, -18)).toBe(6);
  });

  it("returns the number itself when both are equal", () => {
    expect(gcd(9, 9)).toBe(9);
  });
});

describe("lcm", () => {
  it("finds the least common multiple of two positive integers", () => {
    expect(lcm(4, 6)).toBe(12);
    expect(lcm(6, 4)).toBe(12);
    expect(lcm(21, 6)).toBe(42);
  });

  it("returns the product for coprime numbers", () => {
    expect(lcm(7, 13)).toBe(91);
  });

  it("returns 0 when either number is zero", () => {
    expect(lcm(0, 5)).toBe(0);
    expect(lcm(5, 0)).toBe(0);
    expect(lcm(0, 0)).toBe(0);
  });

  it("returns a non-negative result for negative inputs", () => {
    expect(lcm(-4, 6)).toBe(12);
    expect(lcm(4, -6)).toBe(12);
    expect(lcm(-4, -6)).toBe(12);
  });

  it("returns the number itself when both are equal", () => {
    expect(lcm(9, 9)).toBe(9);
  });
});

describe("lerp", () => {
  it("returns a at t=0 and b at t=1", () => {
    expect(lerp(2, 10, 0)).toBe(2);
    expect(lerp(2, 10, 1)).toBe(10);
  });

  it("returns exact endpoints for floating-point inputs", () => {
    expect(lerp(0.1, 0.7, 1)).toBe(0.7);
    expect(lerp(-1e10, 1, 1)).toBe(1);
  });

  it("interpolates between a and b", () => {
    expect(lerp(0, 10, 0.5)).toBe(5);
    expect(lerp(0, 100, 0.25)).toBe(25);
  });

  it("works when a is greater than b", () => {
    expect(lerp(10, 0, 0.25)).toBe(7.5);
  });

  it("handles negative values", () => {
    expect(lerp(-10, 10, 0.5)).toBe(0);
  });

  it("extrapolates when t is outside [0, 1]", () => {
    expect(lerp(0, 10, 2)).toBe(20);
    expect(lerp(0, 10, -0.5)).toBe(-5);
  });

  it("returns a when a equals b", () => {
    expect(lerp(3, 3, 0.7)).toBe(3);
  });
});

describe("inverseLerp", () => {
  it("returns 0 at a and 1 at b", () => {
    expect(inverseLerp(2, 10, 2)).toBe(0);
    expect(inverseLerp(2, 10, 10)).toBe(1);
  });

  it("returns the fraction between a and b", () => {
    expect(inverseLerp(0, 10, 5)).toBe(0.5);
    expect(inverseLerp(0, 100, 25)).toBe(0.25);
  });

  it("works when a is greater than b", () => {
    expect(inverseLerp(10, 0, 7.5)).toBe(0.25);
  });

  it("handles negative values", () => {
    expect(inverseLerp(-10, 10, 0)).toBe(0.5);
  });

  it("does not clamp values outside [a, b]", () => {
    expect(inverseLerp(0, 10, 20)).toBe(2);
    expect(inverseLerp(0, 10, -5)).toBe(-0.5);
  });

  it("returns 0 when a equals b", () => {
    expect(inverseLerp(3, 3, 3)).toBe(0);
    expect(inverseLerp(3, 3, 7)).toBe(0);
  });

  it("undoes lerp", () => {
    expect(inverseLerp(2, 10, lerp(2, 10, 0.75))).toBe(0.75);
  });
});
