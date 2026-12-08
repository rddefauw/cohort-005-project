/**
 * Parses a URL query string into a plain object of key/value pairs.
 *
 * - A leading `?` is optional and ignored.
 * - Keys and values are percent-decoded, and `+` is treated as a space.
 * - A key without `=` maps to an empty string.
 * - When a key appears more than once, the last value wins.
 * - Keys such as `__proto__` become ordinary own properties and never
 *   change the prototype of the result.
 */
export function parseQuery(search: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of new URLSearchParams(search)) {
    Object.defineProperty(result, key, {
      value,
      writable: true,
      enumerable: true,
      configurable: true,
    });
  }
  return result;
}
