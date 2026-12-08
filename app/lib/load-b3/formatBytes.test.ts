import { describe, it, expect } from "vitest";
import { formatBytes } from "./formatBytes";

describe("formatBytes", () => {
  it("formats zero as bytes", () => {
    expect(formatBytes(0)).toBe("0 B");
  });

  it("formats values below 1 KB as whole bytes", () => {
    expect(formatBytes(1)).toBe("1 B");
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(1023)).toBe("1023 B");
  });

  it("rounds fractional byte counts to whole bytes", () => {
    expect(formatBytes(1.4)).toBe("1 B");
  });

  it("formats kilobytes", () => {
    expect(formatBytes(1024)).toBe("1 KB");
    expect(formatBytes(1536)).toBe("1.5 KB");
  });

  it("formats megabytes", () => {
    expect(formatBytes(1024 ** 2)).toBe("1 MB");
    expect(formatBytes(2.25 * 1024 ** 2)).toBe("2.3 MB");
  });

  it("formats gigabytes", () => {
    expect(formatBytes(1024 ** 3)).toBe("1 GB");
    expect(formatBytes(10.5 * 1024 ** 3)).toBe("10.5 GB");
  });

  it("keeps values beyond 1024 GB in GB", () => {
    expect(formatBytes(2048 * 1024 ** 3)).toBe("2048 GB");
  });

  it("moves to the next unit when rounding reaches 1024", () => {
    expect(formatBytes(1023.6)).toBe("1 KB");
    expect(formatBytes(1024 ** 2 - 1)).toBe("1 MB");
    expect(formatBytes(1024 ** 3 - 1)).toBe("1 GB");
  });

  it("throws for negative or non-finite input", () => {
    expect(() => formatBytes(-1)).toThrow(RangeError);
    expect(() => formatBytes(Number.NaN)).toThrow(RangeError);
    expect(() => formatBytes(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});
