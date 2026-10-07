export const CONSENT_COOKIE = 'roots_cookie_consent'
const ONE_YEAR = 60 * 60 * 24 * 365

export function hasConsent(): boolean {
  if (typeof document === 'undefined') return false
  return document.cookie.split('; ').some((c) => c === `${CONSENT_COOKIE}=1`)
}

export function saveConsent(): void {
  document.cookie = `${CONSENT_COOKIE}=1; max-age=${ONE_YEAR}; path=/; SameSite=Lax`
}
