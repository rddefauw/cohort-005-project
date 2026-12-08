/**
 * Returns a shallow copy of `object` containing every own enumerable
 * property except those named in `keys`. The input is not modified.
 */
export function omit<T extends object, K extends keyof T>(
  object: T,
  keys: readonly K[]
): Omit<T, K> {
  const result = { ...object };
  for (const key of keys) {
    delete result[key];
  }
  return result;
}
