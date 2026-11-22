"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Globe, X } from "@/lib/icons";
import { getLocalePath, type SupportedLocale } from "@/lib/i18n";
import { getCookieTranslations } from "@/data/translations/cookies";
import { OPEN_SETTINGS_EVENT, useCookieConsent } from "@/lib/cookies/consent";

interface CookieConsentBannerProps {
  locale: SupportedLocale;
}

export function CookieConsentBanner({ locale }: CookieConsentBannerProps) {
  const { mounted, hasDecided, consent, acceptAll, rejectAll, savePreferences } =
    useCookieConsent();
  const [showSettings, setShowSettings] = useState(false);
  const [externalMediaToggle, setExternalMediaToggle] = useState(false);

  const t = getCookieTranslations(locale);

  useEffect(() => {
    setExternalMediaToggle(consent.externalMedia);
  }, [consent.externalMedia]);

  useEffect(() => {
    const handleOpenSettings = () => {
      setExternalMediaToggle(consent.externalMedia);
      setShowSettings(true);
    };

    const handleHashChange = () => {
      if (window.location.hash === "#cookies") {
        handleOpenSettings();
      }
    };

    window.addEventListener(OPEN_SETTINGS_EVENT, handleOpenSettings);
    window.addEventListener("hashchange", handleHashChange);

    if (typeof window !== "undefined" && window.location.hash === "#cookies") {
      handleOpenSettings();
    }

    return () => {
      window.removeEventListener(OPEN_SETTINGS_EVENT, handleOpenSettings);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [consent.externalMedia]);

  useEffect(() => {
    if (!showSettings) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowSettings(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showSettings]);

  if (!mounted) {
    return null;
  }

  const handleSave = () => {
    savePreferences(externalMediaToggle);
    setShowSettings(false);
  };

  const handleAcceptAll = () => {
    acceptAll();
    setShowSettings(false);
  };

  const handleRejectAll = () => {
    rejectAll();
    setShowSettings(false);
  };

  return (
    <>
      {/* ── Initial Cookie Banner (shown until the visitor makes a choice) ── */}
      {!hasDecided && !showSettings ? (
        <aside
          role="dialog"
          aria-live="polite"
          aria-label={t.bannerTitle}
          className="fixed bottom-4 inset-x-4 sm:left-6 sm:right-auto sm:max-w-[460px] z-[90] rounded-2xl bg-[#FCFAF7]/98 backdrop-blur-md border border-[#D5B878]/50 shadow-[0_20px_50px_rgba(11,26,18,0.22)] p-5 sm:p-6 text-[#132218]"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#132B1E] text-[#ECCF96] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-serif font-semibold text-[16px] leading-snug text-[#132218]">
                {t.bannerTitle}
              </h2>
              <p className="mt-1.5 font-sans text-[12.5px] leading-relaxed text-[#4E5A51]">
                {t.bannerDesc}
              </p>

              <div className="mt-2.5 flex items-center gap-3 text-[11px] font-medium text-[#8C6D2B]">
                <Link
                  href={getLocalePath(locale, "privacy")}
                  className="underline underline-offset-2 hover:text-[#132B1E] transition-colors"
                >
                  {t.privacyLabel}
                </Link>
                <span aria-hidden="true" className="text-[#C9B896]">
                  ·
                </span>
                <Link
                  href={getLocalePath(locale, "imprint")}
                  className="underline underline-offset-2 hover:text-[#132B1E] transition-colors"
                >
                  {t.imprintLabel}
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#EAE4D7] flex flex-col sm:flex-row sm:items-center gap-2">
            <button
              type="button"
              onClick={handleRejectAll}
              className="w-full sm:flex-1 px-3.5 py-2 rounded-full border border-[#C8BEA8] bg-white hover:bg-[#F5F1E8] text-[#132218] text-[12px] font-semibold transition-colors cursor-pointer"
            >
              {t.rejectAll}
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="w-full sm:flex-1 px-3.5 py-2 rounded-full bg-[#132B1E] hover:bg-[#0D1E14] text-white text-[12px] font-semibold shadow-sm transition-colors cursor-pointer"
            >
              {t.acceptAll}
            </button>
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="w-full sm:w-auto px-3 py-2 rounded-full text-[#556358] hover:text-[#132218] hover:bg-[#EFECE4] text-[12px] font-medium transition-colors cursor-pointer"
            >
              {t.settingsBtn}
            </button>
          </div>
        </aside>
      ) : null}

      {/* ── Granular Cookie Preferences Modal ── */}
      {showSettings ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#08130C]/65 backdrop-blur-xs"
          onClick={() => setShowSettings(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-[#FCFAF7] border border-[#E5DEC9] shadow-2xl overflow-hidden text-[#132218]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 bg-[#0E2016] text-white border-b border-[#D5B878]/30">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 border border-[#ECCF96]/35 flex items-center justify-center text-[#ECCF96] shrink-0">
                  <ShieldCheck className="w-4.5 h-4.5" />
                </div>
                <h2 id="cookie-modal-title" className="font-serif text-lg sm:text-xl font-normal">
                  {t.modalTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                aria-label={t.closeLabel}
                className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <p className="font-sans text-[13px] leading-relaxed text-[#4E5A51]">
                {t.modalDesc}
              </p>

              {/* Category 1: Strictly Necessary */}
              <div className="rounded-2xl border border-[#E6DFCF] bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Lock className="w-4 h-4 text-[#8C6D2B] shrink-0" />
                    <span className="font-serif font-semibold text-[14.5px] text-[#132218]">
                      {t.necessaryTitle}
                    </span>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EFF5F0] text-[#1A4D2E] text-[11px] font-semibold">
                    {t.necessaryBadge}
                  </span>
                </div>
                <p className="mt-2 font-sans text-[12px] leading-relaxed text-[#556358]">
                  {t.necessaryDesc}
                </p>
              </div>

              {/* Category 2: External Media (Google Maps) */}
              <div className="rounded-2xl border border-[#E6DFCF] bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Globe className="w-4 h-4 text-[#8C6D2B] shrink-0" />
                    <span className="font-serif font-semibold text-[14.5px] text-[#132218]">
                      {t.externalTitle}
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={externalMediaToggle}
                    aria-label={t.externalTitle}
                    onClick={() => setExternalMediaToggle((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                      externalMediaToggle ? "bg-[#132B1E]" : "bg-[#D2CBB9]"
                    }`}
                  >
                    <span
                      className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                        externalMediaToggle
                          ? "ltr:translate-x-5.5 rtl:-translate-x-5.5"
                          : "ltr:translate-x-1 rtl:-translate-x-1"
                      }`}
                    />
                  </button>
                </div>
                <p className="mt-2 font-sans text-[12px] leading-relaxed text-[#556358]">
                  {t.externalDesc}
                </p>
              </div>

              <div className="flex items-center gap-3 text-[11.5px] font-medium text-[#8C6D2B] pt-1">
                <Link
                  href={getLocalePath(locale, "privacy")}
                  onClick={() => setShowSettings(false)}
                  className="underline underline-offset-2 hover:text-[#132B1E]"
                >
                  {t.privacyLabel}
                </Link>
                <span aria-hidden="true" className="text-[#C9B896]">
                  ·
                </span>
                <Link
                  href={getLocalePath(locale, "imprint")}
                  onClick={() => setShowSettings(false)}
                  className="underline underline-offset-2 hover:text-[#132B1E]"
                >
                  {t.imprintLabel}
                </Link>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F5F1E7] border-t border-[#E6DFCF] flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleRejectAll}
                className="px-4 py-2 rounded-full border border-[#C8BEA8] bg-white hover:bg-[#FAF8F5] text-[#132218] text-xs font-semibold transition-colors cursor-pointer"
              >
                {t.rejectAll}
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-4 py-2 rounded-full border border-[#132B1E]/30 bg-[#EFECE3] hover:bg-[#E5DFD0] text-[#132218] text-xs font-semibold transition-colors cursor-pointer"
              >
                {t.saveBtn}
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-5 py-2 rounded-full bg-[#132B1E] hover:bg-[#0D1E14] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
              >
                {t.acceptAll}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

