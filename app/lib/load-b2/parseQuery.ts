/**
 * Parses a URL query string into a plain object of key/value pairs.
 *
 * - A leading `?` is optional and ignored.
 * - Keys and values are percent-decoded, and `+` is treated as a space.
 * - A key without `=` maps to an empty string.
 * - When a key appears more than once, the last value wins.
 */
export function parseQuery(search: string): Record<string, string> {
  const result: Record<string, string> = Object.create(null);
  for (const [key, value] of new URLSearchParams(search)) {
    result[key] = value;
  }
  return { ...result };
}
