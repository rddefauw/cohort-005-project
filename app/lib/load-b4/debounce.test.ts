import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { debounce } from "./debounce";

describe("debounce", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("waits ms before calling fn", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 100);
    debounced();
    vi.advanceTimersByTime(99);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("restarts the wait on every call", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 100);
    debounced();
    vi.advanceTimersByTime(80);
    debounced();
    vi.advanceTimersByTime(80);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(20);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("calls fn once with the latest arguments after a burst", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 50);
    debounced("a", 1);
    debounced("b", 2);
    debounced("c", 3);
    vi.advanceTimersByTime(50);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("c", 3);
  });

  it("fires again after a quiet period", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 50);
    debounced(1);
    vi.advanceTimersByTime(50);
    debounced(2);
    vi.advanceTimersByTime(50);
    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenNthCalledWith(1, 1);
    expect(fn).toHaveBeenNthCalledWith(2, 2);
  });

  it("keeps separate timers for separate debounced functions", () => {
    const fnA = vi.fn();
    const fnB = vi.fn();
    const a = debounce(fnA, 30);
    const b = debounce(fnB, 30);
    a();
    vi.advanceTimersByTime(20);
    b();
    vi.advanceTimersByTime(10);
    expect(fnA).toHaveBeenCalledTimes(1);
    expect(fnB).not.toHaveBeenCalled();
    vi.advanceTimersByTime(20);
    expect(fnB).toHaveBeenCalledTimes(1);
  });

  it("preserves this from the call", () => {
    let seen: unknown;
    const obj = {
      value: 7,
      run: debounce(function (this: { value: number }) {
        seen = this.value;
      }, 10),
    };
    obj.run();
    vi.advanceTimersByTime(10);
    expect(seen).toBe(7);
  });

  it("with ms 0, defers the call until timers run", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 0);
    debounced();
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(0);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("throws when ms is negative or not finite", () => {
    expect(() => debounce(() => {}, -1)).toThrow(RangeError);
    expect(() => debounce(() => {}, Number.NaN)).toThrow(RangeError);
    expect(() => debounce(() => {}, Infinity)).toThrow(RangeError);
  });
});
