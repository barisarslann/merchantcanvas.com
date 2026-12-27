"use client";

import { useSiteLocale } from "../lib/locale";

export function SkipLink() {
  return (
    <a className="skip-link" href="#main-content">
      {useSiteLocale() === "tr" ? "İçeriğe geç" : "Skip to content"}
    </a>
  );
}
