// Lightweight client-side check so we can disable the submit button /
// show inline feedback before ever hitting the network. The backend is
// still the source of truth for validation.
export function isValidUrl(value) {
  if (!value || typeof value !== 'string') return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidAlias(alias) {
  if (!alias) return true; // optional field
  return /^[a-zA-Z0-9_-]{3,20}$/.test(alias);
}
