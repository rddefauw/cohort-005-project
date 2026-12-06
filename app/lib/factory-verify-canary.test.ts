import { describe, it, expect } from "vitest";

// Deliberately failing canary for the software factory's Verify-failure path (Ticket #12).
describe("factory verify canary", () => {
  it("asserts 1 + 1 equals 3", () => {
    expect(1 + 1).toBe(3);
  });
});
