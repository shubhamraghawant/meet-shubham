const ALLOWED_EXTERNAL_PROTOCOLS = new Set(['https:', 'http:']);
const ALLOWED_CONTACT_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:']);

/**
 * Validates untrusted external URLs so dangerous protocols like javascript: or data:
 * can never be rendered into href or src attributes.
 */
export function sanitizeExternalUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_EXTERNAL_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Validates contact links including mailto: and tel: URIs alongside https: links.
 */
export function sanitizeContactHref(rawHref: string | null | undefined): string {
  if (!rawHref) return '#';
  const trimmed = rawHref.trim();
  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_CONTACT_PROTOCOLS.has(parsed.protocol)) {
      return '#';
    }
    return parsed.toString();
  } catch {
    return '#';
  }
}

/**
 * Strips non-printable ASCII control characters from externally fetched strings.
 */
export function safeText(value: string | null | undefined, maxLength = 240): string {
  if (!value) return '';
  let cleaned = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code >= 32 && code !== 127) {
      cleaned += value[i];
    }
  }
  const normalized = cleaned.trim();
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength - 1)}…`;
}
