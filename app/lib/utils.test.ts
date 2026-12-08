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
