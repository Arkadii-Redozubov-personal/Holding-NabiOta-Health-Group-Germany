"use client";

import { useCallback, useEffect, useState } from "react";

export const CONSENT_COOKIE_NAME = "nabiota_cookie_consent";
const CONSENT_STORAGE_KEY = "nabiota_cookie_consent_v1";
const CONSENT_EVENT = "nabiota:cookie-consent-changed";
const OPEN_SETTINGS_EVENT = "nabiota:open-cookie-settings";
const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days

export interface CookieConsentState {
  version: number;
  necessary: true;
  externalMedia: boolean;
  updatedAt: string;
}

const DEFAULT_CONSENT: CookieConsentState = {
  version: 1,
  necessary: true,
  externalMedia: false,
  updatedAt: "",
};

function parseConsentPayload(raw: string | null): CookieConsentState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (typeof parsed !== "object" || parsed === null) return null;
    return {
      version: 1,
      necessary: true,
      externalMedia: Boolean(parsed.externalMedia),
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
    };
  } catch {
    return null;
  }
}

export function readStoredConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;

  try {
    const cookiePrefix = `${CONSENT_COOKIE_NAME}=`;
    const cookieMatch = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith(cookiePrefix));
    if (cookieMatch) {
      const parsedCookie = parseConsentPayload(
        decodeURIComponent(cookieMatch.slice(cookiePrefix.length))
      );
      if (parsedCookie) return parsedCookie;
    }
  } catch {
    // ignore cookie parsing issues
  }

  try {
    return parseConsentPayload(window.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function writeStoredConsent(externalMedia: boolean): CookieConsentState {
  const next: CookieConsentState = {
    version: 1,
    necessary: true,
    externalMedia,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    const serialized = JSON.stringify(next);
    try {
      const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(
        serialized
      )}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secureFlag}`;
    } catch {
      // ignore cookie write errors
    }

    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, serialized);
    } catch {
      // ignore localStorage errors
    }

    window.dispatchEvent(new CustomEvent<CookieConsentState>(CONSENT_EVENT, { detail: next }));
  }

  return next;
}

export function openCookieSettingsModal(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_SETTINGS_EVENT));
  }
}

export function useCookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [stored, setStored] = useState<CookieConsentState | null>(null);

  useEffect(() => {
    setMounted(true);
    setStored(readStoredConsent());

    const handleChange = (event: Event) => {
      const custom = event as CustomEvent<CookieConsentState>;
      setStored(custom.detail ?? readStoredConsent());
    };

    window.addEventListener(CONSENT_EVENT, handleChange);
    return () => window.removeEventListener(CONSENT_EVENT, handleChange);
  }, []);

  const acceptAll = useCallback(() => {
    setStored(writeStoredConsent(true));
  }, []);

  const rejectAll = useCallback(() => {
    setStored(writeStoredConsent(false));
  }, []);

  const savePreferences = useCallback((externalMedia: boolean) => {
    setStored(writeStoredConsent(externalMedia));
  }, []);

  return {
    mounted,
    hasDecided: mounted && stored !== null,
    consent: stored ?? DEFAULT_CONSENT,
    acceptAll,
    rejectAll,
    savePreferences,
    openSettings: openCookieSettingsModal,
  };
}

export { OPEN_SETTINGS_EVENT };

