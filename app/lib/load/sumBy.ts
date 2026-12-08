type NumericKeys<T> = {
  [K in keyof T]-?: T[K] extends number ? K : never;
}[keyof T];

/**
 * Sums a single numeric property across a list of objects.
 * Returns 0 for an empty list.
 */
export function sumBy<T, K extends NumericKeys<T>>(
  items: readonly T[],
  key: K
): number {
  let total = 0;
  for (const item of items) {
    total += item[key] as number;
  }
  return total;
}
