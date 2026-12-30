import { products } from "../../../content/site";
import help from "../../../content/bundlecanvas-help.json";
import guide from "../../../docs/multitier-discounts/guide.module.css";
import { pageMetadata } from "../../../lib/metadata";
import styles from "../../multitier-discounts/policies.module.css";

export const metadata = pageMetadata(
  "BundleCanvas privacy policy",
  "What the BundleCanvas Shopify app reads from your store, what it keeps and for how long, who else receives it, and how to have it deleted.",
  "/apps/bundlecanvas/privacy-policy",
);

// The wording is the policy of the BundleCanvas repository. Change it there and import it again.
const lastUpdated = "30 December 2026";

export default function BundleCanvasPrivacyPolicy() {
  return (
    <main>
      <article className="legal-page">
        <header className="legal-hero">
          <div className="container narrow">
            <p className="eyebrow">{products.bundlecanvas.name} · MerchantCanvas</p>
            <h1>Privacy policy</h1>
            <p>We don&apos;t ask Shopify for your customers&apos; names, email addresses, phone numbers or postal addresses. We don&apos;t sell data or use it for advertising.</p>
            <span>Last updated: {lastUpdated}</span>
          </div>
        </header>
        <div className={`container narrow legal-body ${styles.policyBody} ${styles.importedPolicy} ${guide.prose}`} dangerouslySetInnerHTML={{ __html: help.policy.html }} />
      </article>
    </main>
  );
}
