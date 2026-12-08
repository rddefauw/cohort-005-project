import { describe, it, expect } from "vitest";
import { pick } from "./pick";

describe("pick", () => {
  it("copies only the named properties", () => {
    const source = { a: 1, b: "two", c: true };
    expect(pick(source, ["a", "c"])).toEqual({ a: 1, c: true });
  });

  it("returns an empty object when no keys are given", () => {
    expect(pick({ a: 1 }, [])).toEqual({});
  });

  it("does not mutate the source object", () => {
    const source = { a: 1, b: 2 };
    const result = pick(source, ["a"]);
    expect(source).toEqual({ a: 1, b: 2 });
    expect(result).not.toBe(source);
  });

  it("skips keys that are not present on the object", () => {
    const source: { a: number; b?: number } = { a: 1 };
    const result = pick(source, ["a", "b"]);
    expect(result).toEqual({ a: 1 });
    expect("b" in result).toBe(false);
  });

  it("keeps properties whose value is undefined", () => {
    const source = { a: undefined, b: 2 };
    const result = pick(source, ["a"]);
    expect("a" in result).toBe(true);
    expect(result.a).toBeUndefined();
  });

  it("copies values by reference", () => {
    const nested = { x: 1 };
    const result = pick({ nested, other: 0 }, ["nested"]);
    expect(result.nested).toBe(nested);
  });

  it("ignores inherited properties", () => {
    const proto = { inherited: 1 };
    const source = Object.create(proto) as { inherited: number; own: number };
    source.own = 2;
    expect(pick(source, ["inherited", "own"])).toEqual({ own: 2 });
  });
});
