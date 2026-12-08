/**
 * Convert text into a URL-friendly slug: lowercased words joined with dashes.
 * Whitespace and other non-alphanumeric characters separate words; leading,
 * trailing, and repeated separators are collapsed.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .join("-");
}
