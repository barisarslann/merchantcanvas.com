import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { StructuredData } from "../../components/StructuredData";
import { TrackedLink } from "../../components/TrackedLink";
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

// Imported steps that told merchants to test a campaign while it was inactive.
// An inactive campaign gives no discount, so that test could only fail. They are
// corrected here so mtd-guide.json stays the recorded import. A phrase that is
// missing stops the build: check this list again after a re-import.
const corrections: readonly { section: string; from: string; to: string }[] = [
  {
    section: "quantity-breaks",
    from: "Save inactive, then test quantities 1, 2, 3 and a return to 1.",
    to: "Check quantities 1, 2 and 3 in Preview. Save and activate the campaign, then test the same quantities and a return to 1 in your cart and checkout.",
  },
  // Since 29 December 2026 a new campaign counts the chosen products together.
  { section: "quantity-breaks", from: "<h3>Buy More of One Cart Line</h3>", to: "<h3>Buy More Units</h3>" },
  {
    section: "quantity-breaks",
    from: "Use unlimited discounted quantity per line if every qualifying unit should receive that rate.",
    to: "Every counted unit receives the rate of the tier it reaches. There is no unit limit to set.",
  },
  {
    section: "quantity-breaks",
    from: "Use Quantity Breaks when every unit on a qualifying line should receive the same highest-matching rate;",
    to: "Use Quantity Breaks when every counted unit should receive the same highest-matching rate;",
  },
  {
    section: "quantity-breaks",
    from: "<strong>Each cart line</strong> is evaluated separately. One unit of each of two products does not create a two-unit line. Different properties can also keep the same variant on separate lines.",
    to: "A new campaign counts all chosen products together, so one unit of each of two chosen products reaches the 2-unit tier. With <strong>Each product on its own</strong> it does not, and different properties can keep the same variant on separate lines that count separately.",
  },
  {
    section: "product-selection",
    from: "Save inactive, reopen and confirm it persisted. Test an unselected product.",
    to: "Save inactive, reopen and confirm it persisted. After you activate the campaign, test a selected and an unselected product.",
  },
  {
    section: "buy-x-get-y",
    from: "Save inactive, then test the qualifying purchase and a cart missing the buy item.",
    to: "Save and activate the campaign, then test the qualifying purchase and a cart missing the buy item. An inactive campaign gives no discount and adds no gift.",
  },
  {
    section: "gifts",
    from: "Enable Gift Auto-Add in the exact theme, save inactive, review and test.",
    to: "Enable Gift Auto-Add in the exact theme. Save and activate the campaign at a quiet time, then test it in your cart and checkout. An inactive campaign adds no gift.",
  },
];

for (const { section, from } of corrections) {
  const imported = guide.sections.find((item) => item.id === section)?.parts ?? [];
  const matches = imported.reduce((count, part) => count + (part.html ?? "").split(from).length - 1, 0);
  if (matches !== 1) throw new Error(`Guide correction for "${section}" matches ${matches} times: ${from}`);
}

function correctedHtml(section: string, html = "") {
  return corrections.reduce(
    (text, item) => (item.section === section ? text.replace(item.from, item.to) : text),
    html,
  );
}

// Shown under a tutorial when the app no longer matches what its narration says.
const tutorialNotes: Record<string, ReactNode> = {
  "02": (
    <p>
      <strong>Changed since this video:</strong> a new campaign counts all chosen products together. At 0:55 the video
      says each cart line counts separately. To get that, choose <strong>Each product on its own</strong> in Quantity
      counting. The offer in the video covers one product, so its results stay the same.
    </p>
  ),
};

// Site-owned additions for app changes released after the imported edition.
// Kept outside mtd-guide.json so a re-import of the source guide keeps them.
const supplements: Record<string, ReactNode> = {
  "quick-start": (
    <>
      <h3 id="choose-offer">Changes since this edition: choosing the offer</h3>
      <p>
        The steps above, the video, and the chooser and Offer screenshots in this guide show an earlier version.
        Campaigns now start like this:
      </p>
      <ol>
        <li>
          Select <strong>Create New Campaign</strong>. In <strong>Choose campaign type</strong>, pick a recipe under{" "}
          <strong>Start with a popular recipe</strong>, or a format under <strong>Build a custom campaign</strong>:
          Tiered discount, Buy X Get Y or Gift offer. <strong>More recipes</strong> lists the rest.
        </li>
        <li>
          The <strong>Offer</strong> step asks <strong>What do you want to offer?</strong> and shows your choice.{" "}
          <strong>Change</strong> picks another offer and starts the form over.
        </li>
        <li>
          Check the campaign name. MTD suggests one from the first tier, such as &ldquo;Buy 3, save 15%&rdquo;; you can
          edit it. Then choose percentage or fixed amount.
        </li>
        <li>
          Offers are automatic by default. To use a discount code instead, open <strong>More options</strong> and select{" "}
          <strong>Discount Code</strong>.
        </li>
        <li>
          Conditions, Rewards and Review &amp; launch work as described. If the offer has a product-page card, the card
          customers see appears below the tiers in Rewards. <strong>Preview</strong>{" "}is on Rewards and on Review &amp;
          launch.
        </li>
      </ol>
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
      <p>
        <strong>Collection offers and store-wide offers on the 2nd or 3rd item</strong> are quicker. After you save,
        select <strong>Turn on in theme editor</strong>. The editor opens with <strong>Product page offer</strong>{" "}
        already turned on, so you only click <strong>Save</strong>. The offer then appears above the Buy buttons of the
        products it covers. To place the block yourself instead, select <strong>Choose the spot myself</strong>.
      </p>
    </>
  ),
  widgets: (
    <>
      <h3>Quantity offer cards and Mix and match offer</h3>
      <p>Two newer product page blocks. MTD suggests them through <strong>Add to product page</strong>.</p>
      <ul>
        <li>
          <strong>Quantity offer cards</strong> are for percentage quantity breaks that count{" "}
          <strong>Each product on its own</strong>. Each tier is a card with its unit price and total. When all chosen
          products count together, MTD suggests <strong>Quantity Tiers</strong> instead.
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
  "quantity-breaks": (
    <>
      <h3>Changes since this edition</h3>
      <ul>
        <li>
          <strong>Recipe name:</strong> start from the <strong>Quantity breaks</strong> recipe in Choose campaign type.
        </li>
        <li>
          <strong>Quantity counting:</strong> a new campaign starts with <strong>All chosen products together</strong>,
          which adds up the units of every selected product, or of all products when you select none. Choose{" "}
          <strong>Each product on its own</strong> to count only units of the same product and variant. Campaigns saved
          before 29 December 2026 keep their own choice. Until then, the form called these options All eligible products
          together and Each cart line separately.
        </li>
        <li>
          <strong>Fixed amounts:</strong>{" "}Rewards asks &ldquo;How is the amount taken off?&rdquo; With &ldquo;$5 off
          from 3 units,&rdquo; <strong>Off every unit</strong> takes $15 off three units.{" "}
          <strong>Once per cart line</strong> takes $5 off a line, whatever its quantity. Campaigns saved before
          30 December 2026 keep once per cart line until you change them.
        </li>
        <li>
          <strong>Price tier names:</strong>{" "}price tiers leave item 1 at full price, so the form names them
          &ldquo;Tier 1 &mdash; item 2&rdquo; and &ldquo;Tier 2 &mdash; item 3&rdquo;. The screenshot above is from an
          earlier version.
        </li>
      </ul>
      <h3 id="first-item-positions">1st item 20%, 2nd item 30%</h3>
      <p>
        Use this when the first item should be discounted too, and each item has its own rate. The items can be
        different products or several units of one product.
      </p>
      <ol>
        <li>
          Create a new campaign from the recipe <strong>1st item 20% off, 2nd item 30% off</strong>. Or choose{" "}
          <strong>Quantity Breaks</strong> in Conditions, then <strong>Discount each unit by position</strong>.
        </li>
        <li>Choose what counts: all products, or up to 100 products or variants that you select.</li>
        <li>In Rewards, set the percentage of each position. You can use up to 5 positions.</li>
        <li>
          Check the totals in Preview. Save and activate the campaign at a quiet time, then test it in your cart and
          checkout before you announce the offer. An inactive campaign gives no discount.
        </li>
      </ol>
      <div className="table-wrap">
        <table>
          <caption>Calculated examples: 1st item 20%, 2nd item 30%</caption>
          <thead>
            <tr><th>Cart</th><th>Discount</th><th>Total</th></tr>
          </thead>
          <tbody>
            <tr><td>One item at $100</td><td>$20</td><td>$80</td></tr>
            <tr><td>$100 and $50</td><td>$20 + $15</td><td>$115</td></tr>
            <tr><td>$100, $50 and $10</td><td>$20 + $15; the $10 item stays at full price</td><td>$125</td></tr>
            <tr><td>Two units of a $100 item</td><td>$20 + $30</td><td>$150</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        All units of these items are counted together, highest price first unless you choose lowest first. Only
        percentages work here. An existing campaign cannot be switched to this mode: create
        a new one, then stop the old one. The storefront blocks do not show this offer yet, so describe it on the
        product page yourself. The cart and checkout show the price of each unit next to the line, in English.
      </p>
      <p>
        <strong>After the last item:</strong> units after the last position stay at full price unless you change this
        setting. <strong>Repeat from the start</strong> starts the percentages again, so 0% and 50% give half price on
        units 2, 4, 6 and so on. <strong>Keep the last rate</strong> gives the last percentage to every later unit.
        Both cover the first 20 units. The cart and checkout then show a short text such as &ldquo;Multi-buy: 50%
        off&rdquo; instead of the unit prices.
      </p>
      <p>
        <strong>Refunds:</strong> Shopify refunds the average discounted price of a line. If a customer buys two units
        of the same $100 item for $150 and returns one, Shopify suggests $75, not $80 or $70.
      </p>
    </>
  ),
  "buy-x-get-y": (
    <>
      <h3>Changes since this edition</h3>
      <p>
        The Buy X Get Y recipe is now named <strong>Buy X, get a free gift</strong>. <strong>Buy X Get Y</strong> is also
        under Build a custom campaign.
      </p>
    </>
  ),
  gifts: (
    <>
      <h3>Changes since this edition</h3>
      <p>
        The gift-threshold recipe is now named <strong>Gift at cart threshold</strong>. <strong>Gift offer</strong> is
        under Build a custom campaign.
      </p>
    </>
  ),
  combinations: (
    <>
      <h3>Changes since this edition</h3>
      <p>
        <strong>Discount Code</strong> is now under <strong>More options</strong> in the Offer step. Offers are
        automatic until you choose it.
      </p>
    </>
  ),
  launch: (
    <>
      <h3>Changes since this edition</h3>
      <p>
        <strong>One use per customer:</strong> a code campaign can now stop a customer from using the code twice. In
        Review &amp; launch, turn on <strong>Limit to one use per customer</strong>. Shopify recognizes a customer by
        their account, or by the email or phone entered at checkout. Automatic discounts don&apos;t have this limit.
      </p>
    </>
  ),
  "cart-value": (
    <>
      <h3>Once per order</h3>
      <p>
        For a new fixed cart-value discount, choose <strong>Once per order</strong> in Rewards to give only the highest
        qualifying tier once across eligible products. Excluded products stay at full price and do not count toward
        the spending threshold unless you enable that option. The reward applies only in the store currency. Existing
        campaigns keep their original calculation.
      </p>
      <h3 id="cart-value-items">Only some products</h3>
      <p>
        A new percentage cart-value discount can cover only part of your catalog, for example everything except used
        and sale items. In Rewards, under <strong>Discounted items</strong>, choose{" "}
        <strong>Only these products and collections</strong> or <strong>All products except these</strong>. You can list
        up to 100 products and 20 collections.
      </p>
      <ul>
        <li>
          Only the discounted items count toward the spending threshold. To count the other items too, select{" "}
          <strong>Count excluded items toward the spending threshold</strong>.
        </li>
        <li>It works with percentage tiers only, without a shipping reward or a maximum discount.</li>
        <li>A campaign saved without this limit can&apos;t get it later. Create a new campaign instead.</li>
        <li>
          The Cart goal bar and Cart Progress blocks don&apos;t show this campaign, so describe the offer on the page
          yourself.
        </li>
        <li>
          A collection only covers the products that are in it. Search your products for words such as
          &ldquo;used&rdquo; or &ldquo;demo&rdquo;, add any that are missing from the collection, then test one of them
          in the cart.
        </li>
      </ul>
    </>
  ),
  theme: (
    <>
      <h3>Cart drawer apps</h3>
      <p>
        Gift Auto-Add works beside cart drawer apps such as UpCart and Slide Cart. When MTD adds or removes a gift,
        the app&apos;s drawer shows the change, and MTD does not open the theme&apos;s own drawer over it. We tested
        both on 24 December 2026, in our demo store on Shopify&apos;s Horizon theme. We have not tested other drawer
        apps, such as iCart, Rebuy or Kaching.
      </p>
      <ul>
        <li>
          If the drawer app has its own free gift or reward feature, set up each gift in one app only. Two apps
          handling the same gift can conflict.
        </li>
        <li>
          The Cart Progress block shows on the cart page and in a theme drawer that accepts app blocks. It does not
          show inside a cart drawer app. Use the drawer app&apos;s own progress bar there, or add Cart Progress to the
          cart page.
        </li>
      </ul>
      <p>
        With the drawer app turned on, test add, remove, add again, remove again and checkout, as with any other cart
        change.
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
                  if (!video) return null;
                  return (
                    <Fragment key={video.id}>
                      <GuideTutorial video={video} />
                      {tutorialNotes[video.id] ? <div className={styles.prose}>{tutorialNotes[video.id]}</div> : null}
                    </Fragment>
                  );
                }
                return (
                  <Fragment key={`${section.id}-${index}`}>
                    {/* Build-time imported, allowlisted public guide HTML; never visitor input. */}
                    <div className={styles.prose} dangerouslySetInnerHTML={{ __html: correctedHtml(section.id, part.html) }} />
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
              <TrackedLink
                href="https://apps.shopify.com/multitier-discounts"
                eventName="install_intent"
                eventData={{
                  product: "multitier-discounts",
                  placement: "docs_footer",
                  destination: "shopify_app_store",
                }}
              >
                Install from Shopify
              </TrackedLink>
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
