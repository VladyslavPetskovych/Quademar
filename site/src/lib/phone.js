/** Loose phone check: +, digits, spaces, dots, dashes, brackets — and 6–15 actual digits. */
const PHONE_RE = /^\+?[\d\s().-]+$/

export function isPhone(v) {
  const digits = v.replace(/\D/g, '').length
  return PHONE_RE.test(v) && digits >= 6 && digits <= 15
}
