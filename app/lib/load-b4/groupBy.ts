/**
 * Groups objects by the value of one of their properties.
 *
 * Each property value is converted to a string to form the Record key, so
 * `1` and `"1"` share a group. Items keep their input order within each
 * group, and the input array is not mutated. Keys such as `"__proto__"` or
 * `"constructor"` are stored as ordinary own properties.
 */
export function groupBy<T, K extends keyof T>(
  items: ReadonlyArray<T>,
  key: K,
): Record<string, T[]> {
  const result: Record<string, T[]> = {};
  for (const item of items) {
    const groupKey = String(item[key]);
    if (Object.hasOwn(result, groupKey)) {
      result[groupKey].push(item);
    } else {
      Object.defineProperty(result, groupKey, {
        value: [item],
        writable: true,
        enumerable: true,
        configurable: true,
      });
    }
  }
  return result;
}
