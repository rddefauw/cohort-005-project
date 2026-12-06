import { describe, it, expect } from "vitest";

// Canary for the software factory's Verify path (Ticket #12). It first
// failed on purpose to exercise the Verify-failure path; the rework Run fixed it.
describe("factory verify canary", () => {
  it("asserts 1 + 1 equals 2", () => {
    expect(1 + 1).toBe(2);
  });
});
