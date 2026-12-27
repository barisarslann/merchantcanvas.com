"use client";

import { useEffect, useRef, useState } from "react";
import { CONSENT_LEVELS, createConsent } from "../lib/consent.js";
import { useSiteLocale } from "../lib/locale";
import { readConsent, saveConsentChoice } from "../lib/privacy";

const consentLabels = {
  en: {
    region: "Cookie and analytics preferences",
    title: "Your privacy choice",
    text: "Analytics helps improve the site. Advertising measurement is separate and only runs when you accept it. Essential storage remembers your choice.",
    error:
      "Optional analytics and advertising are off on this page, but we couldn’t save your preference. Check your browser’s storage settings, then choose again to retry. Your choice may not be remembered on your next visit.",
    advertising: "Analytics + advertising",
    analytics: "Analytics only",
    essential: "Essential only",
    settings: "Cookie preferences",
  },
  tr: {
    region: "Çerez ve analiz tercihleri",
    title: "Gizlilik tercihiniz",
    text: "Analiz, siteyi iyileştirmemize yardım eder. Reklam ölçümü ayrıdır ve yalnız siz kabul ederseniz çalışır. Zorunlu depolama, tercihinizi hatırlar.",
    error:
      "İsteğe bağlı analiz ve reklam ölçümü bu sayfada kapalı, ama tercihinizi kaydedemedik. Tarayıcınızın depolama ayarlarını kontrol edip yeniden seçin. Tercihiniz bir sonraki ziyaretinizde hatırlanmayabilir.",
    advertising: "Analiz + reklam",
    analytics: "Yalnız analiz",
    essential: "Yalnız zorunlu",
    settings: "Çerez tercihleri",
  },
};

type ConsentLevel = "essential" | "analytics" | "analytics-advertising";

export function CookieConsent() {
  const labels = consentLabels[useSiteLocale()];
  const [visible, setVisible] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const firstActionRef = useRef<HTMLButtonElement>(null);
  const returnFocusIdRef = useRef<string | null>(null);
  const pendingReloadRef = useRef(false);

  useEffect(() => {
    const initialCheck = window.setTimeout(() => {
      setVisible(!readConsent());
    }, 0);
    const open = (event: Event) => {
      const detail =
        event instanceof CustomEvent
          ? (event.detail as { returnFocusId?: string } | undefined)
          : undefined;
      returnFocusIdRef.current = detail?.returnFocusId || null;
      setVisible(true);
      window.setTimeout(() => firstActionRef.current?.focus(), 0);
    };
    window.addEventListener("merchantcanvas:open-consent", open);
    return () => {
      window.clearTimeout(initialCheck);
      window.removeEventListener("merchantcanvas:open-consent", open);
    };
  }, []);

  function choose(level: ConsentLevel) {
    const previous = readConsent();
    const next = createConsent(level);
    const needsReload =
      pendingReloadRef.current ||
      Boolean(previous?.analytics && !next.analytics) ||
      Boolean(previous?.advertising && !next.advertising);

    if (!saveConsentChoice(level)) {
      // Failed persistence switches this document to essential-only. Remember
      // already-loaded providers even though readConsent() now reports denied.
      pendingReloadRef.current = needsReload || Boolean(previous?.analytics);
      setSaveError(true);
      return;
    }
    setSaveError(false);
    setVisible(false);
    if (needsReload) {
      window.location.reload();
      return;
    }
    const returnFocusId = returnFocusIdRef.current;
    returnFocusIdRef.current = null;
    if (returnFocusId) {
      window.setTimeout(
        () => document.getElementById(returnFocusId)?.focus(),
        0,
      );
    }
  }

  if (!visible) return null;

  return (
    <aside
      id="cookie-preferences"
      className="cookie-banner"
      role="region"
      aria-label={labels.region}
      aria-describedby={saveError ? "cookie-preferences-error" : undefined}
    >
      <div>
        <strong>{labels.title}</strong>
        <p>{labels.text}</p>
        {saveError && (
          <p id="cookie-preferences-error" role="alert">
            {labels.error}
          </p>
        )}
      </div>
      <div className="cookie-actions">
        <button
          ref={firstActionRef}
          type="button"
          className="button button-primary"
          onClick={() => choose(CONSENT_LEVELS.advertising)}
        >
          {labels.advertising}
        </button>
        <button
          type="button"
          className="button button-secondary"
          onClick={() => choose(CONSENT_LEVELS.analytics)}
        >
          {labels.analytics}
        </button>
        <button
          type="button"
          className="button button-quiet"
          onClick={() => choose(CONSENT_LEVELS.essential)}
        >
          {labels.essential}
        </button>
      </div>
    </aside>
  );
}

export function CookieSettingsButton() {
  const labels = consentLabels[useSiteLocale()];

  return (
    <button
      id="cookie-settings-button"
      type="button"
      className="footer-button"
      aria-controls="cookie-preferences"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("merchantcanvas:open-consent", {
            detail: { returnFocusId: "cookie-settings-button" },
          }),
        )
      }
    >
      {labels.settings}
    </button>
  );
}
