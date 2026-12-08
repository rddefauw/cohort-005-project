const MAX_EMAIL_LENGTH = 254;
const MAX_LOCAL_LENGTH = 64;

const LOCAL_PART =
  /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const DOMAIN_LABEL = /^[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/;
const TLD = /^[A-Za-z]{2,63}$/;

/**
 * Returns true when `text` looks like a plausible email address:
 * exactly one "@" separating a non-empty local part (no leading, trailing
 * or consecutive dots) from a domain with at least two labels and an
 * alphabetic top-level domain. Surrounding whitespace is not allowed.
 * This is a sanity check, not full RFC 5322 validation.
 */
export function isEmail(text: string): boolean {
  if (typeof text !== "string") return false;
  if (text.length === 0 || text.length > MAX_EMAIL_LENGTH) return false;

  const at = text.indexOf("@");
  if (at <= 0 || text.lastIndexOf("@") !== at) return false;

  const local = text.slice(0, at);
  const domain = text.slice(at + 1);

  if (local.length > MAX_LOCAL_LENGTH || !LOCAL_PART.test(local)) return false;

  const labels = domain.split(".");
  if (labels.length < 2) return false;
  if (!labels.every((label) => DOMAIN_LABEL.test(label))) return false;

  return TLD.test(labels[labels.length - 1]);
}
