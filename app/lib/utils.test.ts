import { describe, it, expect } from "vitest";
import { sign, sum } from "./utils";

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
    expect(Object.is(sign(-0), 0)).toBe(true);
  });

  it("returns 0 for NaN", () => {
    expect(sign(NaN)).toBe(0);
  });
});
