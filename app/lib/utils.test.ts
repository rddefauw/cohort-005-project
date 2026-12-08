import { describe, it, expect } from "vitest";
import { max, min, sum } from "./utils";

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
  it("returns the first argument when it is larger", () => {
    expect(max(5, 3)).toBe(5);
  });

  it("returns the second argument when it is larger", () => {
    expect(max(2, 7)).toBe(7);
  });

  it("handles equal numbers", () => {
    expect(max(4, 4)).toBe(4);
  });

  it("handles negative numbers", () => {
    expect(max(-4, -1)).toBe(-1);
  });
});
