/**
 * Flattens one level of nested arrays. Non-array elements are kept as-is;
 * arrays nested deeper than one level are left intact. The input is not
 * mutated.
 */
export function flatten<T>(nested: ReadonlyArray<T | ReadonlyArray<T>>): T[] {
  const result: T[] = [];
  for (const item of nested) {
    if (Array.isArray(item)) {
      result.push(...(item as ReadonlyArray<T>));
    } else {
      result.push(item as T);
    }
  }
  return result;
}
