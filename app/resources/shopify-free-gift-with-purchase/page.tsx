import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { TrackedLink } from "../../components/TrackedLink";
import { mtdEducation, products } from "../../content/site";
import { guideIllustrations } from "../../content/guide-illustrations";
import { pageMetadata } from "../../lib/metadata";

const path = "/resources/shopify-free-gift-with-purchase";
const title = "How to give a free gift with purchase in Shopify";
const description =
  "Give a free product when an order reaches an amount or includes a product. Build it with Shopify's own Buy X Get Y discount, see where that stops, and test the cart before launch.";

export const metadata = pageMetadata(
  "Free gift with purchase in Shopify",
  "How to give a free gift with purchase in Shopify: Buy X Get Y set to free, why the gift isn’t added for the shopper, automatic adding and what to test.",
  path,
);

// Our own demo-store carts, 28 December 2026. Totals were read in the cart or on
// the checkout page; no order was placed.
const testCarts = [
  ["$48, below the minimum", "No gift is added", "$48"],
  ["$50, exactly the minimum", "One gift at $0", "$50"],
  ["$52, then the page is refreshed", "Still one gift at $0", "$52"],
  ["$52, then a $12 item is removed", "The gift leaves the cart", "$40"],
  ["$52, and the gift product is also bought", "One is paid for, one is free", "$60"],
  ["$80, then the campaign is turned off or deleted", "The gift leaves the cart on the next page", "$80"],
  ["30% off code in the cart, combining on", "The gift stays free", "$36.40"],
  ["30% off code in the cart, combining off", "The gift leaves the cart and isn’t charged", "$36.40"],
  ["30% off code at checkout, combining on", "The gift stays free", "$36.40"],
  ["30% off code at checkout, combining off", "The code replaces the gift discount, so the gift is charged at $8", "$42"],
];

export default function FreeGiftWithPurchasePage() {
  const multiTier = products["multitier-discounts"];

  return (
    <ArticleLayout
      title={title}
      description={description}
      category="Promotion operations"
      readingTime="6 min read"
      reviewed="28 December 2026"
      reviewedIso="2026-12-28"
      published="21 December 2026"
      publishedIso="2026-12-21"
      illustration={guideIllustrations.freeGiftCart}
      path={path}
      takeaways={[
        "Shopify’s Buy X Get Y discount can make a gift free, but the shopper has to add the gift to the cart.",
        "Keep the gift at its real price and discount it to free, instead of selling a $0 product.",
        "An app can add the gift when the cart qualifies and take it out when it no longer does.",
        "Test below, at and above the threshold, and what happens when the shopper removes the gift.",
      ]}
    >
      <p className="answer-first">
        A free gift with purchase adds a product at no charge when an order
        qualifies, for example a notebook free on orders over $50. Shopify can
        do this with a Buy X Get Y discount set to Free. The shopper has to add
        the gift to the cart, though: Shopify never adds it for them. If the
        gift should appear in the cart on its own, you need an app.
      </p>
      <p>
        We make <Link href="/apps/multitier-discounts">MultiTier Discounts</Link>, an app that adds the gift when the cart
        qualifies and removes it when the qualifying items leave. The Free plan
        includes this, with one active campaign at a time and no order or
        revenue limit. See how it compares with{" "}
        <Link href="/resources/free-shopify-discount-apps">
          nine other free discount apps
        </Link>.
      </p>

      <h2>First decide what unlocks the gift</h2>
      <div className="article-table" role="table" aria-label="Ways to unlock a free gift">
        <div role="row" className="article-table-head">
          <span role="columnheader">Gift unlocks with</span>
          <span role="columnheader">Example</span>
          <span role="columnheader">Watch for</span>
        </div>
        <div role="row">
          <span role="cell">An order amount</span>
          <span role="cell">Free notebook on orders over $50</span>
          <span role="cell">Shipping and taxes don’t count toward the amount</span>
        </div>
        <div role="row">
          <span role="cell">A specific product</span>
          <span role="cell">Free pouch with any backpack</span>
          <span role="cell">One gift per order, or one for each backpack</span>
        </div>
        <div role="row">
          <span role="cell">A number of items</span>
          <span role="cell">Free sample with any 3 items</span>
          <span role="cell">Which products count toward the 3</span>
        </div>
      </div>

      <h2>Free gift with Shopify’s own discount</h2>
      <p>
        Shopify has no separate gift discount. A Buy X Get Y discount with the
        reward set to Free does the job:
      </p>
      <ol>
        <li>In your Shopify admin, go to Discounts, create a Buy X get Y discount and choose Automatic discount.</li>
        <li>In Customer buys, choose Minimum purchase amount (for example $50) or Minimum quantity of items, and select the products or collections that count.</li>
        <li>In Customer gets, set the quantity to 1, select the gift product and choose Free.</li>
        <li>To give one gift per order, set the maximum number of uses per order to 1.</li>
      </ol>
      <p>
        Shopify’s help page is clear that the free item is never added to the
        cart automatically. The shopper has to find the gift and add it, and
        only then does it become free. Say so on the product page and in the
        cart, or many shoppers will check out without it. The minimum purchase
        amount counts product prices only, not shipping or taxes. If the gift
        sells out, it shows as sold out and nobody can claim it.{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y">
          Read Shopify’s Buy X Get Y help page
        </a>.
      </p>

      <h2>Don’t sell the gift as a $0 product</h2>
      <p>
        A shortcut is to create the gift as its own product priced at $0. If
        that product is published to your online store, anyone who finds it
        can add it, with or without a qualifying order, because nothing checks
        the condition. Keep the gift at its real price and let a discount make
        it free. Then it is free only when the cart qualifies, and the value
        you give away shows up as a discount in your reports.
      </p>

      <h2>When an app is the better fit</h2>
      <p>An app is usually worth it when:</p>
      <ul>
        <li>The gift should be added to the cart automatically once the cart qualifies.</li>
        <li>The gift should leave the cart when the qualifying items are removed.</li>
        <li>The cart should tell shoppers how far they are from the gift.</li>
        <li>Different currencies need their own thresholds instead of one converted amount.</li>
        <li>You want to give one gift chosen from a few variants.</li>
      </ul>

      <h2>Set it up in MultiTier Discounts</h2>
      <p>
        In MultiTier Discounts, a free gift is a Gift offer campaign. The gift
        stays a real Shopify variant with its own SKU and inventory, and a 100%
        reward makes it free. Every plan includes gift offers; the Free plan
        allows one active campaign.
      </p>
      <ol>
        <li>Create a campaign, choose Gift offer and keep it automatic, so no code is needed.</li>
        <li>In Conditions, choose what unlocks the gift: products, collections or cart value.</li>
        <li>In Rewards, enter the minimum, set the gift discount to 100% and select the gift product or its exact variants.</li>
        <li>In Gift delivery, set the quantity and turn on Auto-add gift to cart.</li>
        <li>In your theme, open App embeds, enable Gift Auto-Add and save. Without the embed, the gift is not added.</li>
        <li>Select Preview and add qualifying items and the gift to check the discount.</li>
        <li>Save the campaign. An inactive campaign gives no discount, so activate it at a quiet time and repeat the test in your own cart and checkout before you announce the offer. Auto-add also works only while the campaign is active.</li>
      </ol>
      <p>
        In the demo store above, three $24 notebooks make $72, which passes the
        $50 minimum, and one $12 notebook is added at $0. Two notebooks ($48)
        add nothing. If the shopper removes the gift, it stays removed for that
        cart, even after a refresh. If they change the qualifying items, the
        new cart can get one gift again. If they remove the qualifying items,
        the gift is removed too.
      </p>
      <p>
        The gift can also show in the cart under a neutral name, such as
        “Mystery Notebook”, on every plan. Showing it that way in checkout
        needs Shopify Plus and the MTD Plus plan. A free gift doesn’t make
        shipping free; that is a separate shipping reward.
      </p>
      <p>
        <a href={`${mtdEducation.guideUrl}#gifts`}>
          Follow the illustrated gift setup
        </a>{" "}or the{" "}
        <a href={`${mtdEducation.guideUrl}#mystery`}>
          mystery gift steps
        </a>.
      </p>

      <h2>Check the cost of each gift</h2>
      <p>
        The gift costs you its full product cost on every qualifying order,
        including the smallest one that just passes the threshold. Work out the
        margin on that order, not on your average one. If most orders already
        pass the threshold, the gift rewards what shoppers would buy anyway; set
        it a little above your usual order instead. For bigger rewards as the
        cart grows, read the{" "}
        <Link href="/resources/shopify-tiered-discounts">
          tiered discounts guide
        </Link>.
      </p>

      <h2>Test before launch</h2>
      <div className="checklist-card">
        <h3>Free gift test path</h3>
        <ul className="check-list">
          <li>One step below, at and above the threshold</li>
          <li>The gift appears once, and still once after a refresh</li>
          <li>Remove the gift: it stays removed for the same cart</li>
          <li>Remove the qualifying items: the gift leaves too</li>
          <li>The gift product is out of stock</li>
          <li>Your most common discount code, entered in the cart and then at checkout</li>
          <li>Each currency or market you sell in</li>
          <li>Checkout shows the gift at $0 and the right quantities</li>
        </ul>
      </div>

      <h2>What we saw in our own test carts</h2>
      <p>
        We ran these carts with MultiTier Discounts on 28 December 2026, in our
        demo store on Shopify’s Horizon theme. The offer: spend $50, get an $8
        product free, added automatically, one per order. The code
        rows use the $52 cart.
      </p>
      <div className="article-table" role="table" aria-label="Free gift test carts and what the shopper pays">
        <div role="row" className="article-table-head">
          <span role="columnheader">Cart</span>
          <span role="columnheader">What happened</span>
          <span role="columnheader">Shopper pays</span>
        </div>
        {testCarts.map(([cart, result, total]) => (
          <div role="row" key={cart}>
            <span role="cell">{cart}</span>
            <span role="cell"><b className="article-table-label">What happened</b>{result}</span>
            <span role="cell"><b className="article-table-label">Shopper pays</b>{total}</span>
          </div>
        ))}
      </div>
      <p>
        “Combining on” means that both the gift campaign and the code allow it.
        If either one doesn’t, you get the “off” result.
      </p>
      <p>
        The last row is the one to plan for. MultiTier Discounts can take the
        gift out of the cart, but not once the shopper is on the checkout page.
        If you hand out discount codes, turn on combining in the gift campaign
        and in the code’s own settings in Shopify, then try the code at
        checkout.
      </p>
      <p>
        These carts cover one theme and US dollars. We placed no order, and we
        didn’t test a sold-out gift or other currencies.
      </p>

      <div className="article-cta">
        <div>
          <p className="eyebrow">Related product</p>
          <h2>MultiTier Discounts</h2>
          <p>
            Gift offers with automatic add, quantity tiers, spend tiers,
            position rules and Buy X Get Y in one Shopify app, applied at
            checkout with Shopify Functions.
          </p>
        </div>
        <TrackedLink
          className="button button-primary"
          href={multiTier.installUrl!}
          eventName="install_intent"
          eventData={{
            product: "multitier-discounts",
            placement: "resource_free_gift_cta",
            destination: "shopify_app_store",
          }}
        >
          Install from Shopify
        </TrackedLink>
      </div>
    </ArticleLayout>
  );
}
