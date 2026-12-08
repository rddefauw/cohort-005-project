/**
 * Returns a new array with repeated values removed, keeping the first
 * occurrence of each value in its original order. Values are compared
 * with SameValueZero semantics (so `NaN` equals `NaN`).
 */
export function uniq<T>(items: readonly T[]): T[] {
  return Array.from(new Set(items));
}
