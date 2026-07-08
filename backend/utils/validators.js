const ALIAS_REGEX = /^[a-zA-Z0-9_-]{3,20}$/;

function isValidUrl(value) {
  if (typeof value !== 'string' || value.trim().length === 0) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function isValidAlias(alias) {
  return ALIAS_REGEX.test(alias);
}

module.exports = { isValidUrl, isValidAlias, ALIAS_REGEX };
