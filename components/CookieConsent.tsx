"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { X, Cookie, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

/* ── Types ────────────────────────────────────────────────────────────────── */

export interface CookiePreferences {
  necessary: boolean; // always true
  analytics: boolean;
  marketing: boolean;
}

const DEFAULT_PREFS: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

const COOKIE_NAME = "cookie_consent";
const COOKIE_MAX_AGE = 365 * 24 * 60 * 60; // 1 year in seconds

/* ── Cookie helpers ───────────────────────────────────────────────────────── */

function setCookie(name: string, value: string, maxAge: number) {
  document.cookie = `${name}=${encodeURIComponent(value)};path=/;max-age=${maxAge};SameSite=Lax;Secure`;
}

function getCookie(name: string): string | null {
  const match = document.cookie.match(
    new RegExp(
      "(?:^|; )" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "=([^;]*)",
    ),
  );
  return match ? decodeURIComponent(match[1]) : null;
}

function deleteCookie(name: string) {
  document.cookie = `${name}=;path=/;max-age=0`;
}

/* ── Read / write preferences ─────────────────────────────────────────────── */

export function getConsentPreferences(): CookiePreferences | null {
  if (typeof document === "undefined") return null;
  const raw = getCookie(COOKIE_NAME);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return {
      necessary: true,
      analytics: !!parsed.analytics,
      marketing: !!parsed.marketing,
    };
  } catch {
    return null;
  }
}

function savePreferences(prefs: CookiePreferences) {
  setCookie(COOKIE_NAME, JSON.stringify(prefs), COOKIE_MAX_AGE);
  // Dispatch event so GA / Tawk can react immediately
  window.dispatchEvent(
    new CustomEvent("cookie-consent-update", { detail: prefs }),
  );
}

/* ── Component ────────────────────────────────────────────────────────────── */

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [prefs, setPrefs] = useState<CookiePreferences>(DEFAULT_PREFS);

  // Show banner if no consent cookie exists
  useEffect(() => {
    const stored = getConsentPreferences();
    if (!stored) {
      setVisible(true);
    } else {
      setPrefs(stored);
    }
  }, []);

  // Allow footer "Cookie Settings" link to re-open the banner
  useEffect(() => {
    const handler = () => {
      const stored = getConsentPreferences();
      if (stored) setPrefs(stored);
      setShowSettings(true);
      setVisible(true);
    };
    window.addEventListener("open-cookie-settings", handler);
    return () => window.removeEventListener("open-cookie-settings", handler);
  }, []);

  const dismiss = useCallback((newPrefs: CookiePreferences) => {
    setPrefs(newPrefs);
    savePreferences(newPrefs);
    setVisible(false);
    setShowSettings(false);
  }, []);

  const acceptAll = () =>
    dismiss({ necessary: true, analytics: true, marketing: true });
  const rejectAll = () =>
    dismiss({ necessary: true, analytics: false, marketing: false });
  const saveSettings = () => dismiss(prefs);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-60 flex items-end justify-center sm:items-end sm:justify-end pointer-events-none">
      {/* Backdrop on mobile */}
      <div
        className="absolute inset-0 bg-black/20 pointer-events-auto sm:hidden"
        onClick={rejectAll}
      />

      <div className="relative pointer-events-auto w-full sm:max-w-md m-4 animate-in slide-in-from-bottom-4 duration-300">
        <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 px-5 pt-5 pb-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-brand-50 shrink-0">
              <Cookie className="w-4 h-4 text-brand-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-sm">
                Cookie Preferences
              </h3>
              <p className="text-xs text-gray-400">Manage how we use cookies</p>
            </div>
            <button
              onClick={rejectAll}
              aria-label="Reject and close"
              className="text-gray-400 hover:text-gray-600 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="px-5 pb-5">
            {!showSettings ? (
              <>
                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  We use cookies to analyse site traffic and optimise your
                  experience. Strictly necessary cookies are always active. You
                  can choose which optional cookies to allow.{" "}
                  <Link
                    href="/privacy"
                    className="text-brand-600 hover:underline font-medium"
                  >
                    Privacy Policy
                  </Link>
                </p>

                <div className="flex flex-col gap-2">
                  <Button
                    onClick={acceptAll}
                    size="sm"
                    className="w-full bg-brand-600 hover:bg-brand-700 text-white text-xs"
                  >
                    Accept All Cookies
                  </Button>
                  <Button
                    onClick={rejectAll}
                    variant="outline"
                    size="sm"
                    className="w-full text-xs"
                  >
                    Reject Optional Cookies
                  </Button>
                  <button
                    onClick={() => setShowSettings(true)}
                    className="text-xs text-gray-500 hover:text-gray-700 underline text-center mt-1"
                  >
                    Customise Settings
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-xs text-gray-600 mb-4">
                  Choose which cookies you allow. Necessary cookies cannot be
                  disabled as they are required for core site functionality.
                </p>

                <div className="space-y-3 mb-5">
                  {/* Necessary */}
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <Shield className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-900">
                          Strictly Necessary
                        </span>
                        <span className="text-[10px] text-green-700 bg-green-50 px-2 py-0.5 rounded-full font-medium">
                          Always on
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                        Essential for the website to function. These cannot be
                        switched off.
                      </p>
                    </div>
                  </div>

                  {/* Analytics */}
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-gray-100">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-900">
                          Analytics
                        </span>
                        <button
                          onClick={() =>
                            setPrefs((p) => ({ ...p, analytics: !p.analytics }))
                          }
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                            prefs.analytics ? "bg-brand-600" : "bg-gray-300"
                          }`}
                          aria-checked={prefs.analytics}
                          role="switch"
                          aria-label="Toggle analytics cookies"
                        >
                          <span
                            className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                              prefs.analytics
                                ? "translate-x-5"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                        Help us understand how visitors interact with our
                        website (e.g. Google Analytics).
                      </p>
                    </div>
                  </div>

                  {/* Marketing */}
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-gray-100">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-900">
                          Marketing
                        </span>
                        <button
                          onClick={() =>
                            setPrefs((p) => ({ ...p, marketing: !p.marketing }))
                          }
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                            prefs.marketing ? "bg-brand-600" : "bg-gray-300"
                          }`}
                          aria-checked={prefs.marketing}
                          role="switch"
                          aria-label="Toggle marketing cookies"
                        >
                          <span
                            className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                              prefs.marketing
                                ? "translate-x-5"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                        Used for live chat widgets and personalised content
                        (e.g. Tawk.to).
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={saveSettings}
                    size="sm"
                    className="flex-1 bg-brand-600 hover:bg-brand-700 text-white text-xs"
                  >
                    Save Preferences
                  </Button>
                  <Button
                    onClick={() => setShowSettings(false)}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                  >
                    Back
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
