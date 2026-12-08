import { describe, it, expect } from "vitest";
import { max, sum } from "./utils";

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

describe("max", () => {
  it("returns the larger when the first is bigger", () => {
    expect(max(5, 3)).toBe(5);
  });

  it("returns the larger when the second is bigger", () => {
    expect(max(2, 7)).toBe(7);
  });

  it("handles equal values", () => {
    expect(max(4, 4)).toBe(4);
  });

  it("handles negative numbers", () => {
    expect(max(-4, -1)).toBe(-1);
  });

  it("handles decimals", () => {
    expect(max(0.5, 0.25)).toBe(0.5);
  });
});
