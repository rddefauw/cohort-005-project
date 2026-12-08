import { describe, it, expect } from "vitest";
import { abs, sum } from "./utils";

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
