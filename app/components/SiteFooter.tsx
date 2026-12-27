"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "../content/site";
import { useSiteLocale } from "../lib/locale";
import { CookieSettingsButton } from "./CookieConsent";

const footerLabels = {
  en: {
    home: "MerchantCanvas home",
    about:
      "MultiTier Discounts is live for Shopify promotion workflows. BundleCanvas is coming soon.",
    social: "MerchantCanvas social profiles",
    products: "Products",
    allApps: "All apps",
    company: "Company",
    resources: "Resources",
    docs: "Documentation",
    aboutPage: "About",
    contact: "Contact",
    legal: "Legal",
    privacy: "Privacy",
    terms: "Terms",
    closing: "Built for clarity, evidence, and useful Shopify workflows.",
  },
  tr: {
    home: "MerchantCanvas ana sayfa",
    about:
      "MultiTier Discounts, Shopify kampanyaları için yayında. BundleCanvas yakında.",
    social: "MerchantCanvas sosyal medya hesapları",
    products: "Ürünler",
    allApps: "Tüm uygulamalar",
    company: "Şirket",
    resources: "Kaynaklar",
    docs: "Kurulum rehberi",
    aboutPage: "Hakkımızda",
    contact: "İletişim",
    legal: "Yasal",
    privacy: "Gizlilik",
    terms: "Koşullar",
    closing: "Shopify mağazaları için sade ve işe yarayan uygulamalar.",
  },
};

export function SiteFooter() {
  const labels = footerLabels[useSiteLocale()];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="wordmark" aria-label={labels.home}>
            <Image
              className="brand-lockup brand-lockup-footer"
              src="/brand/merchantcanvas-lockup-dark.svg"
              alt="MerchantCanvas"
              width="330"
              height="48"
            />
          </Link>
          <p>{labels.about}</p>
          <nav className="footer-social" aria-label={labels.social}>
            {siteConfig.socialProfiles.map((profile) => (
              <a key={profile.href} href={profile.href} rel="me">
                {profile.label}
              </a>
            ))}
          </nav>
        </div>
        <div>
          <h2>{labels.products}</h2>
          <Link href="/apps/multitier-discounts">MultiTier Discounts</Link>
          <Link href="/apps/bundlecanvas">BundleCanvas</Link>
          <Link href="/apps">{labels.allApps}</Link>
        </div>
        <div>
          <h2>{labels.company}</h2>
          <Link href="/resources">{labels.resources}</Link>
          <Link href="/docs">{labels.docs}</Link>
          <Link href="/about">{labels.aboutPage}</Link>
          <Link href="/contact">{labels.contact}</Link>
        </div>
        <div>
          <h2>{labels.legal}</h2>
          <Link href="/privacy">{labels.privacy}</Link>
          <Link href="/terms">{labels.terms}</Link>
          <CookieSettingsButton />
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}
        </span>
        <span>{labels.closing}</span>
      </div>
    </footer>
  );
}
