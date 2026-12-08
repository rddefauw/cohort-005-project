/**
 * Groups items into a record keyed by the value of the given property.
 * Items keep their original relative order within each group.
 */
export function groupBy<T, K extends keyof T>(
  items: readonly T[],
  key: K
): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const groupKey = String(item[key]);
    if (!Object.prototype.hasOwnProperty.call(groups, groupKey)) {
      groups[groupKey] = [];
    }
    groups[groupKey].push(item);
  }
  return groups;
}
