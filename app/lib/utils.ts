import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a price in cents to a display string.
 * 0 or null/undefined → "Free", otherwise "$X.XX".
 */
export function formatPrice(cents: number | null | undefined): string {
  if (!cents) return "Free";
  return `$${(cents / 100).toFixed(2)}`;
}

/** Whole days between an ISO timestamp and now. Negative values clamp to 0. */
export function daysSince(iso: string): number {
  const elapsed = Date.now() - new Date(iso).getTime();
  return Math.max(0, Math.floor(elapsed / 86_400_000));
}

/**
 * A short "how long ago" label — "just now", "5m ago", "3h ago", "2d ago",
 * falling back to an absolute date beyond a month.
 *
 * Callers should render this with suppressHydrationWarning: the server and the
 * client can land either side of a minute boundary.
 */
export function formatRelativeTime(iso: string): string {
  const elapsed = Date.now() - new Date(iso).getTime();

  if (Number.isNaN(elapsed)) return "";
  if (elapsed < 60_000) return "just now";

  const minutes = Math.floor(elapsed / 60_000);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;

  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDuration(
  minutes: number,
  showHours: boolean,
  showSeconds: boolean,
  padZeros: boolean
): string {
  if (minutes <= 0) return padZeros ? "00m" : "0m";

  if (showHours && minutes >= 60) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    const hStr = padZeros ? String(h).padStart(2, "0") : String(h);
    const mStr = padZeros ? String(m).padStart(2, "0") : String(m);
    if (showSeconds) {
      return `${hStr}h ${mStr}m 00s`;
    }
    return m > 0 ? `${hStr}h ${mStr}m` : `${hStr}h`;
  }

  const mStr = padZeros ? String(minutes).padStart(2, "0") : String(minutes);
  if (showSeconds) {
    return `${mStr}m 00s`;
  }
  return `${mStr}m`;
}

/** Add two numbers. */
export function sum(a: number, b: number): number {
  return a + b;
}

/** Return the smaller of two numbers. */
export function min(a: number, b: number): number {
  return a < b ? a : b;
}

/** Return the larger of two numbers. */
export function max(a: number, b: number): number {
  return a > b ? a : b;
}

/** Absolute value of a number. */
export function abs(n: number): number {
  return Math.abs(n);
}

/** The sign of a number: -1 if negative, 1 if positive, otherwise 0 (including -0 and NaN). */
export function sign(n: number): -1 | 0 | 1 {
  if (n > 0) return 1;
  if (n < 0) return -1;
  return 0;
}

/** Multiply n by 10^exponent without binary floating-point error. */
function shiftDecimal(n: number, exponent: number): number {
  const [mantissa, exp = "0"] = String(n).split("e");
  return Number(`${mantissa}e${Number(exp) + exponent}`);
}

/**
 * Round n to the given number of decimal digits, with halves rounded away
 * from zero: roundTo(1.005, 2) → 1.01, roundTo(-2.5, 0) → -3.
 * Negative digits round to tens, hundreds, …: roundTo(1234, -2) → 1200.
 * Non-finite values (NaN, ±Infinity) are returned unchanged.
 */
export function roundTo(n: number, digits: number): number {
  if (!Number.isInteger(digits)) {
    throw new RangeError(`digits must be an integer, got ${digits}`);
  }
  if (!Number.isFinite(n)) return n;
  const rounded = Math.round(shiftDecimal(Math.abs(n), digits));
  const result = shiftDecimal(rounded, -digits);
  return n < 0 ? -result : result;
}

/** True if n is an even integer. Non-integers, NaN and Infinity are not even. */
export function isEven(n: number): boolean {
  return Number.isInteger(n) && n % 2 === 0;
}

/** True if n is an odd integer. Non-integers, NaN and Infinity are not odd. */
export function isOdd(n: number): boolean {
  return Number.isInteger(n) && Math.abs(n % 2) === 1;
}

/**
 * Greatest common divisor of two integers, via the Euclidean algorithm.
 * The result is always non-negative; gcd(0, 0) is 0.
 */
export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}

/**
 * Least common multiple of two integers, computed from `gcd`.
 * The result is always non-negative; lcm(n, 0) and lcm(0, 0) are 0.
 */
export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a / gcd(a, b)) * b);
}

/**
 * Linear interpolation between `a` and `b` by `t`: `a` at t=0, `b` at t=1.
 * `t` is not clamped, so values outside [0, 1] extrapolate.
 * Uses the form that returns exactly `a` and `b` at the endpoints.
 */
export function lerp(a: number, b: number, t: number): number {
  return a * (1 - t) + b * t;
}

/**
 * Inverse of `lerp`: where `value` sits between `a` and `b`, as `t` such that
 * `lerp(a, b, t) === value` — 0 at `a`, 1 at `b`.
 * The result is not clamped, so values outside [a, b] give t outside [0, 1].
 * When `a === b` the range is empty and every `t` fits; this returns 0
 * rather than NaN or ±Infinity.
 */
export function inverseLerp(a: number, b: number, value: number): number {
  if (a === b) return 0;
  return (value - a) / (b - a);
}
