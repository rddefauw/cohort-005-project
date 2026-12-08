import { describe, it, expect } from "vitest";
import { pick } from "./pick";

describe("pick", () => {
  it("copies only the named properties", () => {
    expect(pick({ a: 1, b: 2, c: 3 }, ["a", "c"])).toEqual({ a: 1, c: 3 });
  });

  it("returns an empty object when no keys are given", () => {
    expect(pick({ a: 1, b: 2 }, [])).toEqual({});
  });

  it("skips keys that are not present on the object", () => {
    const source: { a: number; b?: number } = { a: 1 };
    const result = pick(source, ["a", "b"]);
    expect(result).toEqual({ a: 1 });
    expect("b" in result).toBe(false);
  });

  it("keeps properties whose value is undefined or null", () => {
    const result = pick({ a: undefined, b: null, c: 3 }, ["a", "b"]);
    expect(result).toEqual({ a: undefined, b: null });
    expect("a" in result).toBe(true);
  });

  it("does not mutate the source object and returns a new object", () => {
    const source = { a: 1, b: 2 };
    const result = pick(source, ["a"]);
    expect(source).toEqual({ a: 1, b: 2 });
    expect(result).not.toBe(source);
  });

  it("copies values by reference (shallow)", () => {
    const nested = { x: 1 };
    const result = pick({ nested, other: 2 }, ["nested"]);
    expect(result.nested).toBe(nested);
  });

  it("ignores inherited properties", () => {
    const proto = { inherited: 1 };
    const source = Object.create(proto) as { inherited: number; own: number };
    source.own = 2;
    expect(pick(source, ["own", "inherited"])).toEqual({ own: 2 });
  });
});
