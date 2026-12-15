import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { StructuredData } from "../../components/StructuredData";
import guide from "../../content/mtd-guide.json";
import { absoluteUrl, pageMetadata, websiteId } from "../../lib/metadata";
import { GuideNavigation, GuideTutorial } from "./GuideControls";
import styles from "./guide.module.css";

const path = "/docs/multitier-discounts";
const title = "MultiTier Discounts merchant guide";
const description = "Set up MultiTier Discounts with illustrated steps and 13 English tutorials for quantity breaks, gifts, widgets, targeting, and checkout testing.";
const canonical = absoluteUrl(path);

export const metadata = pageMetadata(title, description, path);

// Narrow migration of a specified manual; incumbent identity, not a redesign.
const directionContract = `<!--
THESIS: A complete merchant manual, not a second sales landing page.
OWN-WORLD: MerchantCanvas tokens, existing sans, light/dark, ruled reading sections.
STORY: Find a campaign task, follow verified demo steps, watch only when needed, test the cart.
FIRST VIEWPORT: Compact title and edition note, product links, sticky contents beside first chapter.
FORM: Specified manual migration; 17 anchored sections and 13 on-demand tutorials; no concept seed.
-->`;

// Site-owned additions for app changes released after the imported edition.
// Kept outside mtd-guide.json so a re-import of the source guide keeps them.
const supplements: Record<string, ReactNode> = {
  "quick-start": (
    <>
      <h3>Show the offer on your product page</h3>
      <p>
        Customers see an offer on the product page only after its block is in your published theme. For most
        automatic offers, MTD helps you add it right after you save.
      </p>
      <ol>
        <li>Save the offer. If the matching block is not on your product template yet, MTD shows <strong>Add to product page</strong>.</li>
        <li>Select it. Shopify&apos;s theme editor opens your product template with the MTD block added.</li>
        <li>Drag the block above the Buy buttons, then click <strong>Save</strong>.</li>
        <li>Back in MTD, the offer shows <strong>Added to theme template</strong>. Open the product page and check the offer as a customer.</li>
      </ol>
    </>
  ),
  widgets: (
    <>
      <h3>Quantity offer cards and Mix and match offer</h3>
      <p>Two newer product page blocks. MTD suggests them through <strong>Add to product page</strong>.</p>
      <ul>
        <li>
          <strong>Quantity offer cards</strong> are for percentage quantity breaks counted once per cart line, the
          default. Each tier is a card with its unit price and total.
        </li>
        <li>
          <strong>Mix and match offer</strong>, formerly Collection offer, is for collection offers and for
          store-wide offers on the 2nd or 3rd item, such as 10% off the 2nd item. Its app credit line is off by
          default.
        </li>
      </ul>
      <p>
        Their text follows the storefront language in English, German, Spanish, French, Italian, Japanese, Dutch,
        Portuguese and Turkish. Blocks you already placed, such as Quantity Tiers and Collection Upsell, keep
        working; you don&apos;t need to replace them.
      </p>
    </>
  ),
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
      about: { "@id": absoluteUrl("/apps/multitier-discounts#softwareapplication") },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Documentation", item: absoluteUrl("/docs") },
        { "@type": "ListItem", position: 3, name: "MultiTier Discounts", item: canonical },
      ],
    },
  ],
};

export default function MultiTierDiscountsGuide() {
  return (
    <main className={styles.guide}>
      <span hidden dangerouslySetInnerHTML={{ __html: directionContract }} />
      <StructuredData data={schema} />
      <header className={styles.guideHeader}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/docs">Documentation</Link><span aria-hidden="true">/</span>
            <span>MultiTier Discounts</span>
          </nav>
          <p className="eyebrow">MultiTier Discounts documentation</p>
          <h1>{guide.title}</h1>
          <p className={styles.intro}>{guide.intro}</p>
          <p className={styles.edition}>{guide.editionNote}</p>
          <div className={styles.headerLinks}>
            <a href="#quick-start">Set up your first offer</a>
            <Link href="/apps/multitier-discounts#packages">View plans</Link>
            <Link href="/contact?product=multitier-discounts&intent=fit-check">Get setup help</Link>
          </div>
        </div>
      </header>
      <div className={`container ${styles.layout}`}>
        <GuideNavigation sections={guide.toc} />
        <article id="guide-content" className={styles.content} aria-label="MultiTier Discounts merchant guide">
          {guide.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.title}</h2>
              {section.parts.map((part, index) => {
                if ("tutorialId" in part) {
                  const video = guide.videos.find((item) => item.id === part.tutorialId);
                  return video ? <GuideTutorial key={video.id} video={video} /> : null;
                }
                return (
                  <Fragment key={`${section.id}-${index}`}>
                    {/* Build-time imported, allowlisted public guide HTML; never visitor input. */}
                    <div className={styles.prose} dangerouslySetInnerHTML={{ __html: part.html ?? "" }} />
                  </Fragment>
                );
              })}
              {supplements[section.id] ? <div className={styles.prose}>{supplements[section.id]}</div> : null}
            </section>
          ))}
          <footer className={styles.guideFooter}>
            <p>{guide.footerNote}</p>
            <div className={styles.headerLinks}>
              <Link href="/apps/multitier-discounts">Product and plans</Link>
              <a href="https://apps.shopify.com/multitier-discounts">Install from Shopify</a>
              <Link href="/contact?product=multitier-discounts&intent=fit-check">Contact support</Link>
            </div>
            <p className={styles.legalLinks}>
              Application policies: <Link href="/apps/multitier-discounts/privacy-policy">App privacy policy</Link>
              {" · "}<Link href="/apps/multitier-discounts/terms-of-service">App terms</Link>
            </p>
          </footer>
        </article>
      </div>
    </main>
  );
}
