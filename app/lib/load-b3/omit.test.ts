import { describe, it, expect } from "vitest";
import { omit } from "./omit";

describe("omit", () => {
  it("copies all but the named properties", () => {
    expect(omit({ a: 1, b: 2, c: 3 }, ["b"])).toEqual({ a: 1, c: 3 });
  });

  it("omits multiple keys", () => {
    expect(omit({ a: 1, b: 2, c: 3 }, ["a", "c"])).toEqual({ b: 2 });
  });

  it("returns an equal copy when no keys are given", () => {
    const input = { a: 1, b: 2 };
    const result = omit(input, []);
    expect(result).toEqual(input);
    expect(result).not.toBe(input);
  });

  it("does not mutate the input", () => {
    const input = { a: 1, b: 2 };
    omit(input, ["a"]);
    expect(input).toEqual({ a: 1, b: 2 });
  });

  it("removes the key entirely rather than setting it to undefined", () => {
    const result = omit({ a: 1, b: 2 }, ["a"]);
    expect("a" in result).toBe(false);
  });

  it("is a shallow copy", () => {
    const nested = { x: 1 };
    const result = omit({ nested, other: 2 }, ["other"]);
    expect(result.nested).toBe(nested);
  });

  it("returns an empty object when every key is omitted", () => {
    expect(omit({ a: 1, b: 2 }, ["a", "b"])).toEqual({});
  });
});
