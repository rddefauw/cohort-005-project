/**
 * Groups objects by the value of one of their properties.
 *
 * Each property value is converted to a string to form the Record key, so
 * `1` and `"1"` end up in the same group. Groups keep the input order of
 * their items, and the input is not mutated.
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
      result[groupKey] = [item];
    }
  }
  return result;
}
