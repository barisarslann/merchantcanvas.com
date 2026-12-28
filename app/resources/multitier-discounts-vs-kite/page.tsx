import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { TrackedLink } from "../../components/TrackedLink";
import { products } from "../../content/site";
import { guideIllustrations } from "../../content/guide-illustrations";
import { pageMetadata } from "../../lib/metadata";

const path = "/resources/multitier-discounts-vs-kite";
const title = "Kite vs MultiTier Discounts";
const description =
  "Both apps build tiered discounts, Buy X Get Y offers and free gifts with Shopify Functions. They differ in how the price grows, which Shopify plans they serve, targeting and how established they are.";

export const metadata = pageMetadata(
  "Kite vs MultiTier Discounts compared",
  "Kite and MultiTier Discounts side by side: free plans, order limits, Shopify Plus, customer tags, checkout gifts and analytics, checked 24 December 2026.",
  path,
);

const rows = [
  ["Free plan", "First 50 discount orders each month, then $29/month. Not for Shopify Advanced or Plus stores", "1 active campaign with every offer type, on any Shopify plan"],
  ["Paid plans", "Starter $29, Growth $49, Pro $99 a month", "Starter $5.99 (10 campaigns), Pro $12.99 (unlimited), Plus $24.99 a month"],
  ["As orders grow", "The Free plan ends at 50 discount orders a month", "Same price at any order volume; no order or revenue limit"],
  ["Shopify Plus stores", "Growth or Pro; Free and Starter aren’t for Plus", "Any plan; the Plus plan adds the checkout mystery gift"],
  ["Tiered discounts, Buy X Get Y", "Every plan", "Every plan"],
  ["Gift added to the cart", "Every plan", "Every plan"],
  ["Customer tags", "Pro ($99), with segments; logged-in customers from Growth ($49)", "Every plan; no Shopify customer segments"],
  ["Countries and currencies", "Market targeting from Starter ($29)", "Countries in or out, and a spend threshold per currency, on every plan"],
  ["Gift in checkout on Shopify Plus", "“Add free gifts at checkout (Plus Only)” on Pro ($99)", "Gift shown as a mystery gift in checkout on Plus ($24.99)"],
  ["Unique bulk codes", "Up to 10K (Starter) or 100K (Growth)", "One code per campaign"],
  ["Analytics", "“In-built analytics for every offer metric”", "Basic campaign analytics on every plan"],
  ["Cart drawer apps listed", "All Slide Carts, iCart, UpCart and others", "None listed on the App Store; we tested UpCart and Slide Cart on 24 December 2026"],
  ["Admin languages", "English", "9 languages"],
  ["Free trial", "7 days", "14 days"],
  ["Reviews and badge", "4.9 from 1,502 reviews; Built for Shopify; launched June 2023", "3 reviews; no badge yet; launched January 2026"],
];

const costs = [
  ["Basic plan, 30 discount orders a month, one offer", "$0 (Free)", "$0 (Free)"],
  ["Grow plan, 300 discount orders a month, three offers", "$29 (over 50 orders)", "$5.99 (Starter)"],
  ["Shopify Plus, gift shown in checkout", "$99 (Pro)", "$24.99 (Plus)"],
];

export default function KiteComparisonPage() {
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
      illustration={guideIllustrations.spendProgressCart}
      path={path}
      takeaways={[
        "Both apps build tiered discounts, Buy X Get Y offers and auto-added gifts with Shopify Functions.",
        "Kite’s Free plan covers 50 discount orders a month and isn’t for Shopify Advanced or Plus stores. MultiTier Discounts costs the same at any order volume.",
        "Kite has deeper analytics, bulk codes, listed cart drawer apps and far more reviews.",
        "MultiTier Discounts includes customer tags and country targeting on every plan.",
      ]}
    >
      <p className="answer-first">
        Kite and MultiTier Discounts both build tiered discounts, Buy X Get Y
        offers and free gifts added to the cart, with Shopify Functions. Kite
        is the bigger, more established app, with deeper analytics, bulk codes
        and listed cart drawer apps. Its price grows with your discount orders,
        and its lower plans aren’t for Shopify Advanced or Plus stores.
        MultiTier Discounts costs the same at any order volume and includes
        customer tags and country targeting on every plan.
      </p>
      <p>
        We make MultiTier Discounts. Kite’s plans and features below come from
        its{" "}
        <a href="https://apps.shopify.com/kite-free-gift">Shopify App Store listing</a>
        , checked on 24 December 2026. Plans change, so check the listing
        before you decide.
      </p>

      <h2>At a glance</h2>
      <div className="article-table" role="table" aria-label="Kite and MultiTier Discounts compared">
        <div role="row" className="article-table-head">
          <span role="columnheader">Topic</span>
          <span role="columnheader">Kite</span>
          <span role="columnheader">MultiTier Discounts</span>
        </div>
        {rows.map(([topic, kite, mtd]) => (
          <div role="row" key={topic}>
            <span role="cell">{topic}</span>
            <span role="cell"><b className="article-table-label">Kite</b>{kite}</span>
            <span role="cell"><b className="article-table-label">MultiTier Discounts</b>{mtd}</span>
          </div>
        ))}
      </div>

      <h2>When Kite is the better fit</h2>
      <ul>
        <li>You want detailed offer analytics, or thousands of unique codes for email, SMS and influencer campaigns.</li>
        <li>You use a slide cart app that Kite lists, such as UpCart or iCart.</li>
        <li>Your store is on a Basic or Grow plan with under 50 discount orders a month. Kite lists a free allowance for discounted orders. Check the active campaign limit for your Shopify plan before running overlapping offers.</li>
        <li>You target Shopify customer segments.</li>
        <li>You want an app with a long review history and the Built for Shopify badge.</li>
      </ul>

      <h2>When MultiTier Discounts is the better fit</h2>
      <ul>
        <li>Your discount orders go past 50 a month and you want the price to stay flat: $5.99 for 10 campaigns or $12.99 for unlimited.</li>
        <li>Your store is on Shopify Advanced or Plus and you want a low-cost plan.</li>
        <li>You target by customer tag or country, or need spend thresholds in several currencies, without a $29 to $99 plan.</li>
        <li>On Shopify Plus, you want a free gift shown in checkout as a mystery gift.</li>
        <li>You want a 14-day trial, or an admin in a language other than English.</li>
      </ul>

      <h2>What it costs at three store sizes</h2>
      <div className="article-table" role="table" aria-label="Monthly cost examples">
        <div role="row" className="article-table-head">
          <span role="columnheader">Store</span>
          <span role="columnheader">Kite</span>
          <span role="columnheader">MultiTier Discounts</span>
        </div>
        {costs.map(([store, kite, mtd]) => (
          <div role="row" key={store}>
            <span role="cell">{store}</span>
            <span role="cell"><b className="article-table-label">Kite</b>{kite}</span>
            <span role="cell"><b className="article-table-label">MultiTier Discounts</b>{mtd}</span>
          </div>
        ))}
      </div>
      <p>
        Monthly list prices on 24 December 2026, before annual discounts. Both
        apps also offer yearly billing.
      </p>

      <h2>Moving from Kite to MultiTier Discounts</h2>
      <ol>
        <li>List each Kite offer: its type, tiers, products, schedule and who it targets.</li>
        <li>Install MultiTier Discounts and rebuild each offer as a campaign. Check the discount with Preview, then save it as an inactive draft.</li>
        <li>At a quiet time, turn off a Kite offer and then activate its replacement, so a cart never gets both.</li>
        <li>Test the active campaign in your own cart and checkout, because a draft gives no discount: each tier boundary, a gift, your most common code and each currency.</li>
        <li>When the new campaigns work, remove Kite’s widgets from your theme and uninstall it.</li>
      </ol>
      <p>
        For setup steps, read the{" "}
        <Link href="/resources/shopify-tiered-discounts">tiered discounts guide</Link>{" "}
        and the{" "}
        <Link href="/resources/shopify-free-gift-with-purchase">free gift guide</Link>.
        Comparing another app? Read{" "}
        <Link href="/resources/multitier-discounts-vs-discounty">
          Discounty vs MultiTier Discounts
        </Link>
        .
      </p>
      <p>
        Kite is a trademark of its owner, and MerchantCanvas isn’t affiliated
        with Skai Lama. If something here is out of date,{" "}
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
            placement: "resource_vs_kite_cta",
            destination: "shopify_app_store",
          }}
        >
          Install from Shopify
        </TrackedLink>
      </div>
    </ArticleLayout>
  );
}
