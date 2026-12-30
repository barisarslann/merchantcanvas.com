import Link from "next/link";
import { products } from "../../../content/site";
import { pageMetadata } from "../../../lib/metadata";
import styles from "../../multitier-discounts/policies.module.css";

export const metadata = pageMetadata(
  "BundleCanvas terms of service",
  "The terms for using the BundleCanvas Shopify app: what it does, your part, price, how we protect your customers' data, how to stop, and support.",
  "/apps/bundlecanvas/terms-of-service",
);

const lastUpdated = "30 December 2026";

export default function BundleCanvasTermsOfService() {
  return (
    <main>
      <article className="legal-page">
        <header className="legal-hero">
          <div className="container narrow">
            <p className="eyebrow">{products.bundlecanvas.name} · MerchantCanvas</p>
            <h1>Terms of service</h1>
            <p>These terms are the agreement between you, the merchant, and MerchantCanvas (&quot;we&quot;) for the BundleCanvas Shopify app.</p>
            <span>Last updated: {lastUpdated}</span>
          </div>
        </header>
        <div className={`container narrow legal-body ${styles.policyBody}`}>
          <section>
            <h2>1. Agreement</h2>
            <p>By installing or using BundleCanvas, you agree to these terms and to section 6, which covers personal data. The <Link href="/apps/bundlecanvas/privacy-policy">privacy policy</Link> says what the app reads, what it keeps and for how long.</p>
          </section>
          <section>
            <h2>2. What the app does</h2>
            <p>BundleCanvas sells several products as one box on your Shopify Online Store. Its <Link href="/docs/bundlecanvas/limits">limits page</Link> lists what it does not support.</p>
          </section>
          <section>
            <h2>3. Your part</h2>
            <ul>
              <li>You decide what is in a box, its price and its rules, and what your store tells shoppers about it</li>
              <li>Try a box in your own store, up to checkout, before you rely on it</li>
              <li>Follow Shopify&apos;s terms and the laws that apply to your store</li>
              <li>Don&apos;t use the app for unlawful or misleading offers, and don&apos;t try to break into it or disrupt it</li>
            </ul>
          </section>
          <section>
            <h2>4. Price</h2>
            <p>The Shopify App Store listing shows the current price. Any charge goes through Shopify, and you are charged only after you approve it there. If we add a paid plan later, it does not start for your store without your approval.</p>
          </section>
          <section>
            <h2>5. Availability and support</h2>
            <p>We work to keep the app running and correct, but we can&apos;t promise that it is always available or free of errors. For help, write to <a href="mailto:support@merchantcanvas.com">support@merchantcanvas.com</a>.</p>
          </section>
          <section>
            <h2>6. Personal data</h2>
            <p>Order records can count as personal data about your customers. For that data, you decide why it is used, and we handle it for you. We agree to:</p>
            <ul>
              <li>use it only to provide the app to you, as the privacy policy describes, and never sell it or use it for advertising</li>
              <li>let only people who need it to run or support the app reach it, and have them keep it confidential</li>
              <li>encrypt it when it is sent and when it is stored</li>
              <li>use only the service providers named in the privacy policy, and update that page before we add another one that receives this data</li>
              <li>help you answer a customer who asks to see or erase their data</li>
              <li>tell you without undue delay if we learn that your data was lost or that someone reached it without permission</li>
              <li>delete it after the times in the privacy policy, and when Shopify asks us to erase your store&apos;s data after you uninstall</li>
              <li>answer reasonable questions about how we meet these points</li>
            </ul>
            <p>The privacy policy also says where the data is stored and from where we can reach it.</p>
          </section>
          <section>
            <h2>7. Stopping</h2>
            <p>You can stop at any time by uninstalling the app. While a box is live, its product can only be bought through the app, so first open Settings and use <strong>Give products back and stop all boxes</strong>. The <Link href="/docs/bundlecanvas/leaving-bundlecanvas">leaving page</Link> explains what stays in your store. We may stop access for a store that breaks these terms or Shopify&apos;s rules.</p>
          </section>
          <section>
            <h2>8. Ownership</h2>
            <p>Your products, boxes, texts and images stay yours. The app, its name and its design belong to MerchantCanvas.</p>
          </section>
          <section>
            <h2>9. Liability</h2>
            <p>The app is provided &quot;as is&quot; and &quot;as available&quot;. As far as the law allows, we are not liable for indirect or consequential losses, such as lost profit, from using it. Nothing here limits rights that the law does not let us limit.</p>
          </section>
          <section>
            <h2>10. Changes</h2>
            <p>We update this page when the terms change and change the date at the top. If you keep using the app after that, the new terms apply.</p>
          </section>
          <footer>
            <nav aria-label="BundleCanvas policy links">
              <ul>
                <li><Link href="/docs/bundlecanvas">Merchant guide</Link></li>
                <li><Link href="/apps/bundlecanvas/privacy-policy">Privacy policy</Link></li>
              </ul>
            </nav>
          </footer>
        </div>
      </article>
    </main>
  );
}
