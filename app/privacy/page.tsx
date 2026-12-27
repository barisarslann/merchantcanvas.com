import Link from "next/link";
import { siteConfig } from "../content/site";
import { pageMetadata } from "../lib/metadata";
import styles from "../apps/multitier-discounts/policies.module.css";

export const metadata = pageMetadata(
  "Privacy notice",
  "What the MerchantCanvas website collects, how analytics and advertising consent work, which providers are used, and how to ask for your data to be deleted.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <main>
      <article className="legal-page">
        <header className="legal-hero">
          <div className="container narrow">
            <p className="eyebrow">MerchantCanvas website</p>
            <h1>Privacy notice</h1>
            <p>
              You can read this website without giving us your name or email.
              Analytics and advertising measurement stay off until you turn them
              on. We don’t sell personal information.
            </p>
            <span>Last updated: 27 December 2026</span>
          </div>
        </header>
        <div className={`container legal-body ${styles.policyBody}`}>
          <section>
            <h2>1. What this notice covers</h2>
            <p>
              This notice covers the public website at merchantcanvas.com, run by
              MerchantCanvas. Our Shopify apps have their own policies. For
              MultiTier Discounts, read the{" "}
              <Link href="/apps/multitier-discounts/privacy-policy">
                app privacy policy
              </Link>
              .
            </p>
          </section>
          <section>
            <h2>2. When you contact us</h2>
            <p>
              The contact form doesn’t send anything to a MerchantCanvas server.
              It prepares a message in your own email app, and you decide whether
              to send it. If you do, we receive what the message contains: your
              name, email address, store URL if you add it, and what you wrote.
            </p>
            <p>
              We use it to answer you, check whether an app fits your store, and
              send a launch update if you asked for one. Please don’t send
              passwords, access tokens, customer lists, or payment details.
            </p>
          </section>
          <section>
            <h2>3. Analytics and advertising</h2>
            <p>
              Nothing in this section runs if you choose “Essential only” or make
              no choice.
            </p>
            <p>
              <strong>Analytics.</strong> With your analytics consent, the site
              loads Google Analytics 4. It receives the pages you view, technical
              details about your browser and device, your approximate location,
              and four actions: viewing a product, choosing an app, preparing a contact email, and clicking
              through to the Shopify App Store. If you came from a campaign link,
              it also receives that link’s five UTM fields.
            </p>
            <p>
              <strong>Advertising.</strong> With your separate advertising
              consent, the site also loads the Meta Pixel, which receives page
              views, product views, and App Store clicks. It uses Meta’s own
              cookies. We don’t store advertising click IDs or add them to our
              own events.
            </p>
            <p>
              A click to the App Store doesn’t tell us whether you installed the
              app. Shopify reports installs to us separately.
            </p>
          </section>
          <section>
            <h2>4. What is stored in your browser</h2>
            <ul>
              <li>
                Your privacy choice and your light or dark theme, in local
                storage.
              </li>
              <li>
                The five UTM fields of a campaign link, in session storage, only
                with analytics consent.
              </li>
              <li>
                Google Analytics cookies, only with analytics consent, and Meta
                cookies, only with advertising consent.
              </li>
            </ul>
            <p>
              Install links to the Shopify App Store carry a fixed label that
              names the MerchantCanvas page and button you used. It is the same
              for every visitor and does not identify you. If you came from a
              campaign link and gave analytics consent, it carries that
              campaign’s UTM fields instead.
            </p>
          </section>
          <section>
            <h2>5. Changing your mind</h2>
            <p>
              Open “Cookie preferences” in the site footer at any time. If you
              withdraw consent, optional measurement stops, the page reloads
              without those scripts, and their cookies on this site are cleared.
              This can’t recall data that was already sent.
            </p>
            <p>
              If your browser blocks storage, optional measurement stays off and
              we may ask for your choice again next time.
            </p>
          </section>
          <section>
            <h2>6. Providers we use</h2>
            <ul>
              <li>
                <strong>Cloudflare</strong> hosts and protects the website. It
                processes technical request data such as IP address, request
                headers, and timing.
              </li>
              <li>
                <strong>Google</strong> provides our support mailbox and, with
                your consent, Google Analytics.
              </li>
              <li>
                <strong>Meta</strong> provides the Meta Pixel, with your
                advertising consent.
              </li>
              <li>
                <strong>YouTube</strong> provides tutorial videos. A video loads
                from YouTube’s privacy-enhanced player only when you open it.
              </li>
            </ul>
            <p>
              These providers may process data in countries other than yours. We
              may also disclose information when the law requires it.
            </p>
          </section>
          <section>
            <h2>7. How long we keep it</h2>
            <p>
              We keep emails for as long as we need them to help you and to keep
              a record of what was agreed. Google Analytics keeps event data for
              no longer than 14 months. You can ask us to delete an email
              conversation at any time.
            </p>
          </section>
          <section>
            <h2>8. Your rights</h2>
            <p>
              Depending on where you live, you may have the right to see,
              correct, or delete the personal information we hold about you, to
              object to its use, or to complain to your local data protection
              authority. To make a request, email{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. We
              reply within 30 days.
            </p>
          </section>
          <section>
            <h2>9. Security and children</h2>
            <p>
              The website is served over HTTPS only. No online service can
              promise absolute security. The website and our apps are made for
              businesses and are not directed to children.
            </p>
          </section>
          <section>
            <h2>10. Changes and contact</h2>
            <p>
              When our practices change, we update this page and the date at the
              top. Questions about this notice can be sent to{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
