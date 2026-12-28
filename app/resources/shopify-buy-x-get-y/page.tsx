import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { TrackedLink } from "../../components/TrackedLink";
import { mtdEducation, products } from "../../content/site";
import { guideIllustrations } from "../../content/guide-illustrations";
import { pageMetadata } from "../../lib/metadata";

const path = "/resources/shopify-buy-x-get-y";
const title = "How to set up Buy X Get Y in Shopify";
const description =
  "Buy one get one free, or buy one product and get another free. Set it up with Shopify's own discount, see what shoppers have to do themselves, and test the cart before launch.";

export const metadata = pageMetadata(
  "Buy X Get Y and BOGO in Shopify",
  "How to set up Buy X Get Y and BOGO in Shopify: same or different free product, uses per order, what shoppers must add themselves, and what to test.",
  path,
);

export default function BuyXGetYPage() {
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
      illustration={guideIllustrations.buyXGetYSetup}
      path={path}
      takeaways={[
        "Shopify’s own Buy X Get Y discount covers most BOGO offers, with a code or automatically.",
        "Shoppers have to add the free item themselves; Shopify never adds it.",
        "Set the maximum uses per order, or the offer can repeat for every qualifying set.",
        "Test a cart without the buy item, with one set and with two sets.",
      ]}
    >
      <p className="answer-first">
        Buy X Get Y gives a free or discounted item when the shopper buys
        something else, for example buy one notebook and get a second one free.
        Shopify has a Buy X Get Y discount built in, as a code or an automatic
        discount. It covers most offers. What it doesn’t do is put the free
        item in the cart: the shopper has to add it. If that should happen on
        its own, you need an app.
      </p>

      <h2>Three common Buy X Get Y offers</h2>
      <div className="article-table" role="table" aria-label="Common Buy X Get Y offers">
        <div role="row" className="article-table-head">
          <span role="columnheader">Offer</span>
          <span role="columnheader">How to set it</span>
          <span role="columnheader">Watch for</span>
        </div>
        <div role="row">
          <span role="cell">Buy one, get one free</span>
          <span role="cell">Buys 1 of product A, gets 1 of product A free</span>
          <span role="cell">The shopper must add two units</span>
        </div>
        <div role="row">
          <span role="cell">Buy one product, get another free</span>
          <span role="cell">Buys 1 of product A, gets 1 of product B free</span>
          <span role="cell">If product B sells out, nobody can claim it</span>
        </div>
        <div role="row">
          <span role="cell">Buy 2, get 1 at 50% off</span>
          <span role="cell">Buys 2 from a collection, gets 1 from the same collection at 50%</span>
          <span role="cell">Shopify discounts the cheaper item the shopper chooses</span>
        </div>
      </div>
      <p>
        If the offer is a percentage off the second and third items, read the{" "}
        <Link href="/resources/shopify-second-item-discount">
          2nd and 3rd item discount guide
        </Link>{" "}
        instead.
      </p>

      <h2>Buy X Get Y with Shopify’s own discount</h2>
      <ol>
        <li>In your Shopify admin, go to Discounts, create a Buy X get Y discount and choose Discount code or Automatic discount.</li>
        <li>In Customer buys, choose Minimum quantity of items or Minimum purchase amount, and select the products or collections that count.</li>
        <li>In Customer gets, set the quantity, select the products or collections, and choose Free, Percentage or Amount off each.</li>
        <li>Set the maximum number of uses per order if the offer should apply only once in each order.</li>
        <li>Choose who can use it, which other discounts it combines with, and the start and end dates.</li>
      </ol>
      <p>
        Shopify’s help page says shoppers must add every item to the cart
        themselves; the free or discounted item is never added for them. Say
        so on the product page, or shoppers will check out with only the item
        they paid for. Each section can hold up to 100 products, or up to 100
        collections. If the free product sells out, it shows as sold out and
        the offer can’t be claimed. A minimum purchase amount counts product
        prices only, not shipping or taxes.{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y">
          Read Shopify’s Buy X Get Y help page
        </a>.
      </p>

      <h2>One free item per order, or one per set</h2>
      <p>
        Shopify’s own example is a free hat with any T-shirt. The same discount
        can give one free hat for the whole order, or one for each T-shirt.
        The maximum number of uses per order decides which. With buy 1, get 1
        and no limit, three T-shirts and three hats give three free hats. With
        a limit of 1, the same cart gives one. Decide this before launch and
        word the offer to match: “a free hat with your order” and “a free hat
        with every T-shirt” are different promises.
      </p>

      <h2>When an app is the better fit</h2>
      <p>An app is usually worth it when:</p>
      <ul>
        <li>The free item should be added to the cart for the shopper.</li>
        <li>The free item should leave the cart when the buy item is removed.</li>
        <li>The offer should apply only when every product of a set is in the cart.</li>
      </ul>

      <h2>Set it up in MultiTier Discounts</h2>
      <p>
        In MultiTier Discounts, Buy X Get Y is its own campaign type, and the
        free item is always 100% off. Every plan includes it; the Free plan
        allows one active campaign.
      </p>
      <ol>
        <li>Create a campaign, choose Buy X Get Y and keep it automatic, or use a code.</li>
        <li>In Conditions, select the products the shopper buys.</li>
        <li>In Rewards, select the free product. Selecting the buy product doesn’t select the free one for you.</li>
        <li>To add the free item to the cart automatically, turn on automatic addition for the offer and enable Gift Auto-Add in your theme’s App embeds.</li>
        <li>Select Preview and add both the buy product and the free product to check the discount.</li>
        <li>Save the campaign. An inactive campaign gives no discount, so activate it at a quiet time and repeat the test in your own cart and checkout before you announce the offer. Automatic addition also works only while the campaign is active.</li>
      </ol>
      <p>
        If the shopper removes the free item, it stays removed while the cart
        is unchanged, even after a refresh. If they remove the buy item, the
        free item is removed too.
      </p>
      <p>
        <strong>Whole sets.</strong> For an offer like “buy the full set, save
        10%”, use a tiered campaign and turn on Apply only when full set is in
        cart. An incomplete set gets no discount. A separate switch, Apply
        discount to trigger products, decides whether the starting items are
        discounted too.
      </p>
      <p>
        <a href={`${mtdEducation.guideUrl}#buy-x-get-y`}>
          Follow the illustrated Buy X Get Y and full set steps
        </a>, or read the{" "}
        <Link href="/resources/shopify-free-gift-with-purchase">
          free gift with purchase guide
        </Link>{" "}
        for a gift above a cart amount.
      </p>

      <h2>Test before launch</h2>
      <div className="checklist-card">
        <h3>Buy X Get Y test path</h3>
        <ul className="check-list">
          <li>A cart without the buy item</li>
          <li>One qualifying set, then two sets</li>
          <li>The free item is out of stock</li>
          <li>Remove the free item, then the buy item</li>
          <li>Your most common discount code with the offer</li>
          <li>Each currency or market you sell in</li>
          <li>Checkout shows the free item at the right price and quantity</li>
        </ul>
      </div>

      <div className="article-cta">
        <div>
          <p className="eyebrow">Related product</p>
          <h2>MultiTier Discounts</h2>
          <p>
            Buy X Get Y with automatic add, gift offers, quantity tiers, spend
            tiers and position rules in one Shopify app, applied at checkout
            with Shopify Functions.
          </p>
        </div>
        <TrackedLink
          className="button button-primary"
          href={multiTier.installUrl!}
          eventName="install_intent"
          eventData={{
            product: "multitier-discounts",
            placement: "resource_buy_x_get_y_cta",
            destination: "shopify_app_store",
          }}
        >
          Install from Shopify
        </TrackedLink>
      </div>
    </ArticleLayout>
  );
}
