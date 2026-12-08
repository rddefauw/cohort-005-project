const EMAIL_PATTERN =
  /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

/**
 * Returns true when `text` looks like a plausible email address:
 * a dot-atom local part, an "@", and a domain with at least one dot
 * and an alphabetic top-level domain of two or more letters.
 * Surrounding whitespace is ignored. This is a sanity check, not full
 * RFC 5322 validation.
 */
export function isEmail(text: string): boolean {
  if (typeof text !== "string") return false;
  const value = text.trim();
  if (value.length === 0 || value.length > 254) return false;
  const at = value.lastIndexOf("@");
  if (at < 1 || at > 64) return false;
  return EMAIL_PATTERN.test(value);
}
