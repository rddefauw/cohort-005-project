/**
 * Parse a URL query string into a plain object.
 *
 * - A leading "?" is optional.
 * - Keys and values are URL-decoded ("+" decodes to a space).
 * - A key without a value (e.g. "?flag") maps to an empty string.
 * - When a key repeats, the last value wins.
 */
export function parseQuery(search: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of new URLSearchParams(search)) {
    result[key] = value;
  }
  return result;
}
