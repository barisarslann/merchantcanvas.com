import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { TrackedLink } from "../../components/TrackedLink";
import { products } from "../../content/site";
import { guideIllustrations } from "../../content/guide-illustrations";
import { pageMetadata } from "../../lib/metadata";

const path = "/resources/multitier-discounts-vs-discounty";
const title = "Discounty vs MultiTier Discounts";
const description =
  "Both apps run quantity and spend discounts, Buy X Get Y offers and free gifts. Discounty also edits product prices in bulk; MultiTier Discounts applies discounts in the cart and checkout and never changes your prices.";

export const metadata = pageMetadata(
  "Discounty vs MultiTier Discounts compared",
  "Discounty and MultiTier Discounts side by side: free plans, tiers, gifts, variant limits, POS, customer targeting and price editing, checked 24 December 2026.",
  path,
);

const rows = [
  ["Free plan", "3 campaigns and 10 live discounted variants", "1 active campaign with every offer type"],
  ["Paid plans", "Lite $9.90, Essential $29.90, Discounty $49.90, Ultimate $195 a month", "Starter $5.99 (10 campaigns), Pro $12.99 (unlimited), Plus $24.99 a month"],
  ["What plans limit", "Campaigns and live discounted variants: 150, 1,000 or 10,000, unlimited on Ultimate", "Active campaigns only; no order or revenue limit"],
  ["Several tiers in one campaign", "From Essential ($29.90)", "Every plan"],
  ["Buy X Get Y and free gifts", "From Lite ($9.90)", "Every plan"],
  ["Gift added to the cart automatically", "Discounty plan ($49.90)", "Every plan"],
  ["Customer targeting", "Customer segments on the Discounty plan ($49.90)", "Customer tags on every plan; no Shopify customer segments"],
  ["Shopify POS", "Listed; Online or POS targeting on the Discounty plan ($49.90)", "Not listed; we haven’t tested POS yet"],
  ["Product prices", "Bulk price editor: can change prices and compare-at prices for a sale", "Never changes product prices; the discount applies in the cart and checkout"],
  ["Countdown timer", "From Essential ($29.90)", "None"],
  ["Admin languages", "10 languages", "9 languages"],
  ["Free trial", "3 days, and a 30-day money-back guarantee on its website", "14 days"],
  ["Reviews and badge", "4.9 from 1,415 reviews; Built for Shopify; launched October 2022", "3 reviews; no badge yet; launched January 2026"],
];

const costs = [
  ["Quantity tiers on a collection with 200 variants, one campaign", "$29.90 (Essential)", "$0 (Free)"],
  ["Free gift added to the cart over $100", "$49.90 (Discounty)", "$0 (Free)"],
  ["Five tiered campaigns on collections with 3,000 variants", "$49.90 (Discounty)", "$5.99 (Starter)"],
];

export default function DiscountyComparisonPage() {
  const multiTier = products["multitier-discounts"];

  return (
    <ArticleLayout
      title={title}
      description={description}
      category="App comparison"
      readingTime="5 min read"
      reviewed="28 December 2026"
      reviewedIso="2026-12-28"
      published="24 December 2026"
      publishedIso="2026-12-24"
      illustration={guideIllustrations.freeGiftCart}
      path={path}
      takeaways={[
        "Both apps run quantity and spend discounts, Buy X Get Y offers and free gifts.",
        "Discounty can put products on sale by changing their prices, and it lists Shopify POS. MultiTier Discounts never changes product prices.",
        "In Discounty, several tiers in one campaign start at $29.90 and auto-added gifts at $49.90. MultiTier Discounts includes both on every plan.",
        "Discounty’s plans limit live discounted variants; MultiTier Discounts’ plans limit only active campaigns.",
      ]}
    >
      <p className="answer-first">
        Discounty and MultiTier Discounts both run quantity and spend
        discounts, Buy X Get Y offers and free gifts. Discounty is also a bulk
        price editor: it can put many products on sale by changing their
        prices, it lists Shopify POS, and it has a long review history. Its
        plans limit campaigns and live discounted variants, and several tiers
        in one campaign start at $29.90 a month. MultiTier Discounts never
        changes product prices, applies discounts in the cart and checkout, and
        includes tiers, auto-added gifts and customer tags on every plan.
      </p>
      <p>
        We make MultiTier Discounts. Discounty’s plans and features below come
        from its{" "}
        <a href="https://apps.shopify.com/discounty-bulk-discount-sales">
          Shopify App Store listing
        </a>{" "}
        and{" "}
        <a href="https://www.discounty.ai/pricing">pricing page</a>, checked on
        24 December 2026. Plans change, so check them before you decide.
      </p>

      <h2>At a glance</h2>
      <div className="article-table" role="table" aria-label="Discounty and MultiTier Discounts compared">
        <div role="row" className="article-table-head">
          <span role="columnheader">Topic</span>
          <span role="columnheader">Discounty</span>
          <span role="columnheader">MultiTier Discounts</span>
        </div>
        {rows.map(([topic, discounty, mtd]) => (
          <div role="row" key={topic}>
            <span role="cell">{topic}</span>
            <span role="cell"><b className="article-table-label">Discounty</b>{discounty}</span>
            <span role="cell"><b className="article-table-label">MultiTier Discounts</b>{mtd}</span>
          </div>
        ))}
      </div>

      <h2>When Discounty is the better fit</h2>
      <ul>
        <li>You want products to show a sale price and a compare-at price on product and collection pages, set in bulk.</li>
        <li>You sell on Shopify POS and want campaigns there too.</li>
        <li>You want three free campaigns for a small sale of up to 10 variants.</li>
        <li>You want countdown timers or customer segment targeting.</li>
        <li>You want an app with a long review history and the Built for Shopify badge.</li>
      </ul>

      <h2>When MultiTier Discounts is the better fit</h2>
      <ul>
        <li>You want several tiers in one campaign, or a gift added to the cart automatically, without a $29.90 or $49.90 plan.</li>
        <li>Your catalog is large. Plans don’t count variants, only active campaigns.</li>
        <li>You want your product prices left alone: the discount applies in the cart and checkout, and uninstalling doesn’t touch prices.</li>
        <li>You target by customer tag or country, or need spend thresholds in several currencies, on any plan.</li>
        <li>You want a 14-day trial.</li>
      </ul>

      <h2>What it costs at three store sizes</h2>
      <div className="article-table" role="table" aria-label="Monthly cost examples">
        <div role="row" className="article-table-head">
          <span role="columnheader">Store</span>
          <span role="columnheader">Discounty</span>
          <span role="columnheader">MultiTier Discounts</span>
        </div>
        {costs.map(([store, discounty, mtd]) => (
          <div role="row" key={store}>
            <span role="cell">{store}</span>
            <span role="cell"><b className="article-table-label">Discounty</b>{discounty}</span>
            <span role="cell"><b className="article-table-label">MultiTier Discounts</b>{mtd}</span>
          </div>
        ))}
      </div>
      <p>
        Monthly list prices on 24 December 2026, before annual discounts. Both
        apps also offer yearly billing. Prices assume your products can be
        targeted by the chosen rule. Check exact variant selection limits
        separately.
      </p>

      <h2>Moving from Discounty to MultiTier Discounts</h2>
      <ol>
        <li>List each Discounty campaign: its type, tiers, products, schedule and who it targets.</li>
        <li>End any sale that changed product prices, and check that prices and compare-at prices are back to what you want.</li>
        <li>Install MultiTier Discounts and rebuild each campaign. Check the discount with Preview, then save it as an inactive draft.</li>
        <li>At a quiet time, turn off a Discounty campaign and then activate its replacement, so a cart never gets both.</li>
        <li>Test the active campaign in your own cart and checkout, because a draft gives no discount: each tier boundary, a gift, your most common code and each currency. When the new campaigns work, uninstall Discounty.</li>
      </ol>
      <p>
        For setup steps, read the{" "}
        <Link href="/resources/shopify-quantity-breaks-guide">quantity breaks guide</Link>{" "}
        and the{" "}
        <Link href="/resources/shopify-free-gift-with-purchase">free gift guide</Link>.
        Comparing another app? Read{" "}
        <Link href="/resources/multitier-discounts-vs-kite">
          Kite vs MultiTier Discounts
        </Link>
        .
      </p>
      <p>
        Discounty is a trademark of its owner, and MerchantCanvas isn’t
        affiliated with it. If something here is out of date,{" "}
        <Link href="/contact">tell us</Link> and we’ll correct it.
      </p>

      <div className="article-cta">
        <div>
          <p className="eyebrow">Related product</p>
          <h2>MultiTier Discounts</h2>
          <p>
            Spend tiers, quantity breaks, Buy X Get Y and automatic gifts in one
            Shopify app, applied at checkout with Shopify Functions. The Free
            plan includes every standard offer type with one active campaign.
          </p>
        </div>
        <TrackedLink
          className="button button-primary"
          href={multiTier.installUrl!}
          eventName="install_intent"
          eventData={{
            product: "multitier-discounts",
            placement: "resource_vs_discounty_cta",
            destination: "shopify_app_store",
          }}
        >
          Install from Shopify
        </TrackedLink>
      </div>
    </ArticleLayout>
  );
}
