export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || "");
}

export function isValidPKPhone(value) {
  return /^0\d{2,4}-?\d{6,8}$/.test((value || "").trim());
}

export function isNotEmpty(value) {
  return typeof value === "string" ? value.trim().length > 0 : value != null;
}

export function minLength(value, len) {
  return (value || "").length >= len;
}
