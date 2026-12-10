export interface CookieConsentState {
  essential: true;
  preferences: boolean;
  analytics: boolean;
  updatedAt: string;
}

export const COOKIE_CONSENT_NAME = 'sentrai_cookie_consent';
export const COOKIE_DEVICE_ID_NAME = 'sentrai_device_id';
export const COOKIE_LAST_PATH_NAME = 'sentrai_last_path';
export const COOKIE_VIEWPORT_NAME = 'sentrai_viewport';
export const OPEN_COOKIE_SETTINGS_EVENT = 'sentrai:open-cookie-settings';

export function setCookie(name: string, value: string, days = 180): void {
  if (typeof document === 'undefined') return;
  const maxAge = Math.max(0, Math.floor(days * 86400));
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
}

export function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const target = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(target)) {
      return decodeURIComponent(trimmed.slice(target.length));
    }
  }
  return null;
}

export function deleteCookie(name: string): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${encodeURIComponent(name)}=; Max-Age=0; Path=/; SameSite=Lax`;
}

export function getStoredCookieConsent(): CookieConsentState | null {
  const raw = getCookie(COOKIE_CONSENT_NAME);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (typeof parsed.preferences === 'boolean' && typeof parsed.analytics === 'boolean') {
      return {
        essential: true,
        preferences: parsed.preferences,
        analytics: parsed.analytics,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
  } catch {
    return null;
  }
  return null;
}

function generateDeviceToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `dev_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
}

export function applyCookieConsent(
  preferences: boolean,
  analytics: boolean,
  currentPath = '/'
): CookieConsentState {
  const state: CookieConsentState = {
    essential: true,
    preferences,
    analytics,
    updatedAt: new Date().toISOString(),
  };

  setCookie(COOKIE_CONSENT_NAME, JSON.stringify(state), 180);

  if (preferences) {
    const existingDeviceId = getCookie(COOKIE_DEVICE_ID_NAME) || generateDeviceToken();
    setCookie(COOKIE_DEVICE_ID_NAME, existingDeviceId, 180);
    syncBasicDeviceCookies(currentPath, state);
  } else {
    deleteCookie(COOKIE_DEVICE_ID_NAME);
    deleteCookie(COOKIE_LAST_PATH_NAME);
    deleteCookie(COOKIE_VIEWPORT_NAME);
  }

  return state;
}

export function syncBasicDeviceCookies(
  currentPath: string,
  consentOverride?: CookieConsentState | null
): void {
  const consent = consentOverride ?? getStoredCookieConsent();
  if (!consent || !consent.preferences) return;

  const viewport = typeof window !== 'undefined' && window.innerWidth <= 768 ? 'mobile' : 'desktop';
  setCookie(COOKIE_VIEWPORT_NAME, viewport, 30);
  setCookie(COOKIE_LAST_PATH_NAME, currentPath || '/', 30);
}

export function openCookieSettingsModal(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}
