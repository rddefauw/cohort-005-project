/**
 * Flattens `nested` by exactly one level: array elements are spread into
 * the result, non-array elements are kept as-is. Deeper nesting is preserved.
 * Returns a new array and does not mutate the input.
 */
export function flatten<T>(nested: readonly (T | readonly T[])[]): T[] {
  const result: T[] = [];
  for (const item of nested) {
    if (Array.isArray(item)) {
      result.push(...(item as readonly T[]));
    } else {
      result.push(item as T);
    }
  }
  return result;
}
