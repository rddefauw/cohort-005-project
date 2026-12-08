import { describe, it, expect } from "vitest";
import { sumBy } from "./sumBy";

describe("sumBy", () => {
  it("sums a numeric property across objects", () => {
    const items = [{ price: 3 }, { price: 4 }, { price: 5 }];
    expect(sumBy(items, "price")).toBe(12);
  });

  it("returns 0 for an empty list", () => {
    expect(sumBy([] as { price: number }[], "price")).toBe(0);
  });

  it("returns the value for a single item", () => {
    expect(sumBy([{ count: 7 }], "count")).toBe(7);
  });

  it("handles negative numbers and decimals", () => {
    const items = [{ n: -2 }, { n: 0.5 }, { n: 0.25 }];
    expect(sumBy(items, "n")).toBe(-1.25);
  });

  it("only sums the requested key", () => {
    const items = [
      { a: 1, b: 10, label: "x" },
      { a: 2, b: 20, label: "y" },
    ];
    expect(sumBy(items, "a")).toBe(3);
    expect(sumBy(items, "b")).toBe(30);
  });

  it("does not mutate the input", () => {
    const items = [{ v: 1 }, { v: 2 }];
    const copy = structuredClone(items);
    sumBy(items, "v");
    expect(items).toEqual(copy);
  });
});
