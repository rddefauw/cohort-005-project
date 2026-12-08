import { describe, it, expect } from "vitest";
import { abs, isEven, min, sign, sum } from "./utils";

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
