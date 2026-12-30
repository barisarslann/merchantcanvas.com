import Link from "next/link";
import { siteConfig } from "../content/site";
import { pageMetadata } from "../lib/metadata";
import styles from "../apps/multitier-discounts/policies.module.css";

export const metadata = pageMetadata(
  "Website terms",
  "Terms for using the MerchantCanvas website: guides and examples, app availability, pricing, acceptable use, third-party links, and liability.",
  "/terms",
);

export default function TermsPage() {
  return (
    <main>
      <article className="legal-page">
        <header className="legal-hero">
          <div className="container narrow">
            <p className="eyebrow">MerchantCanvas website</p>
            <h1>Website terms</h1>
            <p>
              These terms cover your use of merchantcanvas.com. Installing or
              using one of our Shopify apps is covered by that app’s own terms.
            </p>
            <span>Last updated: 30 December 2026</span>
          </div>
        </header>
        <div className={`container legal-body ${styles.policyBody}`}>
          <section>
            <h2>1. About this website</h2>
            <p>
              MerchantCanvas makes Shopify apps. This website describes the apps,
              their plans and availability, and publishes guides for Shopify
              merchants. By using the website, you agree to these terms.
            </p>
          </section>
          <section>
            <h2>2. Guides and examples</h2>
            <p>
              Guides and product pages are general information. They are not
              legal, tax, accounting, or financial advice. Examples are
              illustrative and do not guarantee revenue, conversion, order value,
              or any other outcome. Test an offer in your own store before you
              launch it.
            </p>
          </section>
          <section>
            <h2>3. App availability</h2>
            <p>
              MultiTier Discounts can be installed from its official Shopify App
              Store listing. BundleCanvas is coming soon and cannot be installed
              yet. Features, compatibility, plans, and limits can change, and we
              update this website when they do.
            </p>
          </section>
          <section>
            <h2>4. Plans and pricing</h2>
            <p>
              Prices on this website are in US dollars and are for information.
              The amount you approve in Shopify is the one that applies. Taxes,
              currency conversion, and Shopify’s own charges may affect the final
              amount. The MultiTier Discounts Plus plan is available only to
              stores that Shopify verifies as Shopify Plus.
            </p>
          </section>
          <section>
            <h2>5. App terms</h2>
            <p>
              Each app has its own terms and privacy policy. For MultiTier
              Discounts, read the{" "}
              <Link href="/apps/multitier-discounts/terms-of-service">
                terms of service
              </Link>{" "}
              and the{" "}
              <Link href="/apps/multitier-discounts/privacy-policy">
                privacy policy
              </Link>
              . For BundleCanvas, read the{" "}
              <Link href="/apps/bundlecanvas/terms-of-service">
                terms of service
              </Link>{" "}
              and the{" "}
              <Link href="/apps/bundlecanvas/privacy-policy">
                privacy policy
              </Link>
              . If they differ from these website terms, the app’s own terms apply
              to the app.
            </p>
          </section>
          <section>
            <h2>6. Acceptable use</h2>
            <p>
              Don’t try to break into the website or disrupt it, upload or send
              malicious content, copy the site automatically in a way that slows
              it down, or use our contact address for unlawful or abusive
              messages.
            </p>
          </section>
          <section>
            <h2>7. Intellectual property</h2>
            <p>
              The MerchantCanvas name, site design, and original texts and images
              remain the property of MerchantCanvas unless stated otherwise. You
              may link to our pages and quote short parts with a link to the
              source. Shopify and other names and marks belong to their owners.
              Mentioning them does not mean they endorse us.
            </p>
          </section>
          <section>
            <h2>8. Links to other services</h2>
            <p>
              The website links to services we don’t control, such as the Shopify
              App Store and YouTube. Their own terms apply when you use them.
            </p>
          </section>
          <section>
            <h2>9. Disclaimer and liability</h2>
            <p>
              The website is provided “as is” and “as available”. We try to keep
              it accurate and online, but we don’t guarantee that it is free of
              errors or always available. To the fullest extent permitted by law,
              MerchantCanvas is not liable for indirect, incidental, special, or
              consequential damages arising from use of the website. Nothing in
              these terms limits rights that the law does not allow us to limit.
            </p>
          </section>
          <section>
            <h2>10. Changes and contact</h2>
            <p>
              We may update these terms. The date at the top shows the latest
              version. Questions can be sent to{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
