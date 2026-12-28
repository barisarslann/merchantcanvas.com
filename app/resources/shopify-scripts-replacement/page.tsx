import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { TrackedLink } from "../../components/TrackedLink";
import { products } from "../../content/site";
import { guideIllustrations } from "../../content/guide-illustrations";
import { pageMetadata } from "../../lib/metadata";

const path = "/resources/shopify-scripts-replacement";
const title = "How to replace Shopify Scripts discounts";
const description =
  "Shopify’s own discounts still hold one tier each and never add a gift to the cart. See what they cover now, rebuild tiered and gift Scripts with an app, and check that each discount really applies.";

export const metadata = pageMetadata(
  "Replace Shopify Scripts discounts",
  "Shopify Scripts stopped on June 30, 2026. See what Shopify's own discounts cover, rebuild tiered and gift Scripts with an app, and check they apply.",
  path,
);

const patterns = [
  ["Spend tiers", "10% off from $100, 15% off from $200", "Tiered discount with the Cart value condition, all tiers in one campaign"],
  ["Quantity breaks", "10% off 3 or more of one product, 15% off 6 or more", "Quantity Breaks, counting each cart line separately"],
  ["Mix and match", "Any 6 of these products, 15% off each", "Quantity Breaks, counting all eligible products together"],
  ["Item position", "2nd item 50% off, or 1st item 20% and 2nd item 30% off", "A price-position rule, or Discount each unit by position (percentages, up to 5 positions)"],
  ["Buy X Get Y", "Buy one, get one free", "Buy X Get Y campaign; the free item can be added to the cart automatically"],
  ["Free gift", "A gift over $100, added to the cart", "Gift offer with Auto-add gift to cart and the Gift Auto-Add app embed turned on"],
  ["Product targeting", "Some products, variants, collections or tags, or all except a few", "Conditions on products or variants, collections or product tags, or any product except the selected ones"],
  ["Full set", "A discount only when the whole set is in the cart", "Apply only when full set is in cart"],
  ["Customer tags", "VIP or staff offers", "Audience Targeting, Customer Tags, for signed-in customers"],
  ["Free shipping", "Free shipping at a spend tier", "Add shipping discount to this tier, at 100% for free shipping"],
  ["Countries", "An offer for some countries only", "Audience Targeting, with countries included or excluded"],
  ["Discount cap", "At most $50 off", "Limit discount amount"],
  ["Discount code", "An offer unlocked by a code", "Discount Code, under More options"],
  ["Checkout message", "A message such as “Buy 3, save 10%” in checkout", "Custom discount message, or a different message for each tier"],
  ["Mystery gift", "A gift shown in checkout under a neutral name", "Keep the selected gift a mystery (Plus plan on Shopify Plus)"],
];

export default function ScriptsReplacementPage() {
  const multiTier = products["multitier-discounts"];

  return (
    <ArticleLayout
      title={title}
      description={description}
      category="Promotion operations"
      readingTime="8 min read"
      reviewed="28 December 2026"
      reviewedIso="2026-12-28"
      published="24 December 2026"
      publishedIso="2026-12-24"
      illustration={guideIllustrations.spendProgressCart}
      path={path}
      takeaways={[
        "Most discount Scripts did what Shopify’s own discounts still can’t do in one discount: several tiers, an automatic gift or a threshold for each currency.",
        "A stopped Script shows no error. Test every promotion you still advertise, including the ones you already moved.",
        "Discount Scripts can move to an app. Payment and shipping Scripts need other tools.",
        "A store can have 25 active automatic discounts, and app discounts count toward that number.",
      ]}
    >
      <p className="answer-first">
        Shopify Scripts stopped running on June 30, 2026. Most discount Scripts
        did something Shopify’s own discounts still can’t do in a single
        discount: several spend or quantity tiers, a gift added to the cart
        automatically, or a separate threshold for each currency. Each Shopify
        discount holds one minimum, so a three-tier offer becomes three
        discounts. An app can keep all the tiers in one campaign.
      </p>
      <p>
        We make <Link href="/apps/multitier-discounts">MultiTier Discounts</Link>, which rebuilds the common discount Scripts
        with Shopify Functions, on any Shopify plan. The Free plan includes
        spend tiers, quantity breaks, Buy X Get Y and automatic gifts, with one
        active campaign at a time and no order or revenue limit. To run several
        offers at once you need a paid plan, from $5.99 a month. See how it
        compares with{" "}
        <Link href="/resources/free-shopify-discount-apps">
          nine other free discount apps
        </Link>.
      </p>

      <h2>What Shopify’s own discounts do now</h2>
      <p>
        Shopify’s built-in discounts have improved, and for a simple Script they
        are enough. As of December 2026:
      </p>
      <ul>
        <li>Amount off products, amount off order, Buy X Get Y and free shipping, each as an automatic discount or a code.</li>
        <li>One minimum per discount: a purchase amount or a number of items. For tiers, you create one discount per tier and stop them from combining, and Shopify applies the best one for the cart.</li>
        <li>Automatic discounts can be limited to specific customers, customer segments or markets.</li>
        <li>Buy X Get Y can make an item free, but the shopper has to add it to the cart.</li>
        <li>On Shopify Plus, product discounts with matching tags can apply to the same item.</li>
        <li>Since April 2, 2026, every Shopify plan can give B2B company customers volume pricing and quantity rules through B2B catalogs.</li>
        <li>Limits: 25 active automatic discounts per store, app discounts included, and up to 5 product or order codes plus 1 shipping code per order.</li>
      </ul>
      <p>
        If your Script was one discount with one threshold, rebuild it with
        Shopify’s own discounts. Use an app or a custom Function when you need
        several tiers in one discount, a gift added to the cart automatically,
        or a different threshold for each currency. Read Shopify’s pages on{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-combinations">
          discount combinations
        </a>
        ,{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount">
          amount off discounts
        </a>{" "}
        and{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y">
          Buy X Get Y
        </a>
        .
      </p>

      <h2>Common Script patterns in MultiTier Discounts</h2>
      <p>
        Every MultiTier Discounts plan includes all the offers below. Plans
        differ by how many campaigns can be active at once: Free 1, Starter
        ($5.99/month) 10 and Pro ($12.99/month) unlimited. Plus ($24.99/month)
        is only for Shopify Plus stores and adds the mystery gift in checkout
        and setup help. Paid plans have a 14-day free trial, and no plan has an
        order or revenue limit.
      </p>
      <div className="article-table" role="table" aria-label="Script patterns and MultiTier Discounts settings">
        <div role="row" className="article-table-head">
          <span role="columnheader">Offer</span>
          <span role="columnheader">What the Script did</span>
          <span role="columnheader">In MultiTier Discounts</span>
        </div>
        {patterns.map(([offer, script, setting]) => (
          <div role="row" key={offer}>
            <span role="cell">{offer}</span>
            <span role="cell">{script}</span>
            <span role="cell">{setting}</span>
          </div>
        ))}
      </div>
      <p>
        Step-by-step guides:{" "}
        <Link href="/resources/shopify-spend-more-save-more">spend tiers</Link>,{" "}
        <Link href="/resources/shopify-quantity-breaks-guide">quantity breaks</Link>,{" "}
        <Link href="/resources/shopify-mix-and-match-discount">mix and match</Link>,{" "}
        <Link href="/resources/shopify-second-item-discount">2nd and 3rd item discounts</Link>,{" "}
        <Link href="/resources/shopify-buy-x-get-y">Buy X Get Y</Link> and{" "}
        <Link href="/resources/shopify-free-gift-with-purchase">free gifts</Link>. For
        tier sizes, read the{" "}
        <Link href="/resources/shopify-tiered-discounts">tiered discounts guide</Link>.
      </p>

      <h2>Replace a tiered cart Script, step by step</h2>
      <p>
        Example: your old Script gave 10% off from $100, 15% off from $200 and
        20% off from $300.
      </p>
      <ol>
        <li>Write down the Script’s tiers, which products counted, and whether it worked with discount codes.</li>
        <li>Install MultiTier Discounts. Select Create New Campaign and, under Build a custom campaign, choose Tiered discount.</li>
        <li>In Conditions, choose Cart value.</li>
        <li>In Rewards, add one tier for each Script tier: 10% from $100, 15% from $200, 20% from $300. Leave the maximum blank unless a tier should stop at an amount.</li>
        <li>If you sell in other currencies, open Currency-specific thresholds and enter each amount, for example CA$140 beside US$100. Amounts are not converted, and a currency without a threshold doesn’t qualify.</li>
        <li>In Review &amp; launch, open Combination Settings and allow what the Script allowed. If the Script only worked for tagged customers, add the tags in Audience Targeting.</li>
        <li>Optional: in the theme editor, add the Cart Progress block to your cart so shoppers see how much more they need to spend.</li>
        <li>Select Preview and check the discount at each tier.</li>
        <li>Save the campaign and activate it at a quiet time. An inactive campaign gives no discount, so test in your own cart and checkout after you activate it: one cent below, at and above each tier, your most common discount code and each currency.</li>
      </ol>

      <h2>Already moved your Scripts? Check that they apply</h2>
      <p>
        A stopped Script showed no error, and a replacement that doesn’t apply
        shows none either: the order goes through at full price. Check each
        promotion you still show on product pages, banners or emails:
      </p>
      <ol>
        <li>List what your Scripts did. Use your saved Ruby files, an exported Scripts customizations report or your agency’s notes.</li>
        <li>Build a cart that should qualify and go to checkout. Look for the discount line.</li>
        <li>Try your largest realistic cart too, not only a small one.</li>
        <li>In your Shopify admin, go to Settings &gt; Apps, open each discount app and select Functions to see which ones are active.</li>
        <li>Open recent orders that should have had the offer. No discount line means the customer paid full price.</li>
        <li>In checkout, look at the shipping rates and payment methods your Scripts used to change. They may be showing again.</li>
      </ol>

      <h2>What MultiTier Discounts doesn’t replace</h2>
      <p>Some Scripts did more than discounts. MultiTier Discounts doesn’t rebuild these:</p>
      <ul>
        <li>Payment Scripts that hide, rename or reorder payment methods. Look for an app with a payment customization Function.</li>
        <li>Shipping Scripts that hide, rename or reorder rates, or change one carrier’s price. MultiTier Discounts only takes a percentage off shipping when a tier is reached.</li>
        <li>Discounts based on line item properties, such as engraving or personalization fields.</li>
        <li>Price changes. It doesn’t change product or compare-at prices and doesn’t round prices. For B2B price lists, use Shopify’s B2B catalogs.</li>
        <li>Rejecting discount codes that a customer enters.</li>
        <li>A once-per-customer limit on automatic offers. Shopify’s automatic discounts don’t have one.</li>
        <li>Rules that need credit limits, purchase order checks or data from outside Shopify.</li>
      </ul>

      <h2>Setup help on Shopify Plus</h2>
      <p>
        On the Plus plan ($24.99/month, for Shopify Plus stores), we set up
        your first campaigns and the checkout gift with you, then check them
        together with a test cart. It’s part of the plan, with no setup fee. We
        take up to two stores a week, in the order they ask. After you choose
        the Plus plan, <Link href="/contact">contact us</Link> with a list of
        what your Scripts used to do.
      </p>

      <h2>Test before launch</h2>
      <div className="checklist-card">
        <h3>Scripts replacement test path</h3>
        <ul className="check-list">
          <li>One cent below, at and just above every tier</li>
          <li>A cart between two tiers, and your largest realistic cart</li>
          <li>A sale price or another product discount in the cart</li>
          <li>Your most common discount code</li>
          <li>A tagged customer and a signed-out customer, if you used customer tags</li>
          <li>Each currency and country you sell in</li>
          <li>A free shipping tier with a real address and delivery rates</li>
          <li>Checkout shows the same result as the cart</li>
        </ul>
      </div>

      <h2>Common questions</h2>
      <h3>Does it combine with my other discounts and codes?</h3>
      <p>
        Each campaign has Combination Settings for product, order and shipping
        discounts, and a new campaign starts with all three off. Shopify also
        checks the other discount’s settings, so both sides have to allow it.
        MultiTier Discounts tiers are product discounts in Shopify’s terms; a
        tier with free shipping is also a shipping discount. When two discounts
        can’t combine, Shopify applies the better one for the customer.
      </p>
      <h3>Will it use up my 25 automatic discounts?</h3>
      <p>
        Each campaign is one Shopify discount with all of its tiers inside it,
        so an automatic campaign uses one of Shopify’s 25 slots, however many
        tiers it has. A code campaign is a discount code, not an automatic
        discount. When you stop a campaign, its Shopify discount is
        deactivated.
      </p>
      <h3>Does it work with Shopify Markets and other currencies?</h3>
      <p>
        Yes, with amounts you enter. Spend thresholds are set for each currency
        and are not converted. Fixed discount amounts are converted at checkout
        with Shopify’s exchange rate. You can also include or exclude
        countries.
      </p>
      <h3>Does it add script tags or edit my theme code?</h3>
      <p>
        No. Its storefront blocks come from a theme app extension that you add
        in the theme editor. The app has no permission to create script tags
        or edit theme files, so the March 1, 2027 script tag shutdown doesn’t
        affect it.
      </p>
      <h3>What happens if I uninstall?</h3>
      <p>
        MultiTier Discounts’ automatic discounts stop applying right away and
        disappear from your Discounts list. The app never changes your product prices or edits
        your theme code, and Shopify removes its storefront blocks.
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
            placement: "resource_scripts_replacement_cta",
            destination: "shopify_app_store",
          }}
        >
          Install from Shopify
        </TrackedLink>
      </div>
    </ArticleLayout>
  );
}
