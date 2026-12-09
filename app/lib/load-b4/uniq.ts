/**
 * Returns a new array with repeated values removed, keeping the first
 * occurrence of each value in its original order. Equality follows
 * SameValueZero (as used by `Set`), so `NaN` is deduplicated and
 * objects are compared by reference.
 */
export function uniq<T>(items: ReadonlyArray<T>): T[] {
  return Array.from(new Set(items));
}
