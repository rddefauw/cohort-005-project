/**
 * Flattens exactly one level of nesting, like `Array.prototype.flat(1)`.
 * Elements that are arrays are spread into the result; other elements are
 * kept as-is. Arrays nested deeper than one level stay as arrays.
 * The input is not modified.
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
