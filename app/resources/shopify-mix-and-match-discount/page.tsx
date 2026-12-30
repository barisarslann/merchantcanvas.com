import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { TrackedLink } from "../../components/TrackedLink";
import { mtdEducation, products } from "../../content/site";
import { guideIllustrations } from "../../content/guide-illustrations";
import { pageMetadata } from "../../lib/metadata";

const path = "/resources/shopify-mix-and-match-discount";
const title = "Mix and match discounts in Shopify";
const description =
  "Let shoppers combine different products to reach a quantity discount, such as any 3 tees for 10% off. Build it with Shopify's own discounts or an app, and test mixed carts.";

export const metadata = pageMetadata(
  "Mix and match discounts in Shopify",
  "How to set up mix and match in Shopify: a minimum quantity across a collection, one discount per tier, counting different products together, and what to test.",
  path,
);

export default function MixAndMatchDiscountPage() {
  const multiTier = products["multitier-discounts"];

  return (
    <ArticleLayout
      title={title}
      description={description}
      category="Promotion operations"
      readingTime="6 min read"
      reviewed="30 December 2026"
      reviewedIso="2026-12-30"
      published="22 December 2026"
      publishedIso="2026-12-22"
      illustration={guideIllustrations.mixAndMatchSetup}
      path={path}
      takeaways={[
        "Only the selected products or collections count toward a Shopify minimum quantity, so one discount can cover a mix of items.",
        "Each quantity tier is its own discount. Don’t let the tiers combine, and Shopify applies the best one.",
        "In MultiTier Discounts, a new quantity campaign adds up all chosen products and applies the tier they reach to all of them.",
        "Test mixed carts, split cart lines and every tier boundary before launch.",
      ]}
    >
      <p className="answer-first">
        A mix and match discount lets shoppers combine different products to
        reach a quantity tier, for example any 3 tees for 10% off and any 5 for
        15% off. Shopify can do one tier on its own: an automatic Amount off
        products discount for a collection, with a minimum quantity of items.
        For more tiers, you create one discount per tier and stop them from
        combining. For all tiers in one campaign, use an app.
      </p>

      <h2>Mix and match or quantity breaks?</h2>
      <div className="article-table" role="table" aria-label="Ways to count a quantity offer">
        <div role="row" className="article-table-head">
          <span role="columnheader">Counts</span>
          <span role="columnheader">Example</span>
          <span role="columnheader">Watch for</span>
        </div>
        <div role="row">
          <span role="cell">Units of one product</span>
          <span role="cell">3 of the same tee, 10% off</span>
          <span role="cell">One each of three tees doesn’t reach the tier</span>
        </div>
        <div role="row">
          <span role="cell">Different products together</span>
          <span role="cell">Any 3 tees, 10% off</span>
          <span role="cell">Which products count toward the tier</span>
        </div>
        <div role="row">
          <span role="cell">Item position</span>
          <span role="cell">2nd tee 25% off, 3rd 50% off</span>
          <span role="cell">Which item counts as second when prices differ</span>
        </div>
      </div>
      <p>
        This guide covers the middle row. For units of one product, read the{" "}
        <Link href="/resources/shopify-quantity-breaks-guide">
          quantity breaks guide
        </Link>
        ; for item positions, read the{" "}
        <Link href="/resources/shopify-second-item-discount">
          2nd and 3rd item discount guide
        </Link>
        .
      </p>

      <h2>Mix and match with Shopify’s own discounts</h2>
      <ol>
        <li>In your Shopify admin, go to Discounts, create an Amount off products discount and choose Automatic discount.</li>
        <li>Enter the discount value, for example 10%.</li>
        <li>In Applies to, choose Specific collections and add the collection, for example Tees.</li>
        <li>In Minimum requirements, choose Minimum quantity of items and enter 3.</li>
        <li>For the next tier, create another discount, for example 15% with a minimum of 5. In Combinations, don’t let either discount combine with other product discounts.</li>
      </ol>
      <p>
        Only items from the selected products or collections count toward the
        minimum quantity, so one tee in each of three colors reaches 3. When
        discounts can’t combine, Shopify applies the best one for the cart, so
        5 tees get 15% off, not 10%. On Shopify Plus, product discounts that are
        allowed to combine can apply to the same item, and a cart of 5 tees
        would get both. A store can have up to 25 active automatic discounts,
        and app discounts count toward that number.{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-combinations">
          Read Shopify’s discount combinations page
        </a>
        .
      </p>
      <p>
        With a fixed amount instead of a percentage, Only apply discount once
        per order is selected by default, so $10 comes off the order once.
        Deselect it to take $10 off each eligible item.{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount">
          Read Shopify’s amount off discounts page
        </a>
        .
      </p>

      <h2>When an app is the better fit</h2>
      <p>An app is usually worth it when:</p>
      <ul>
        <li>You want every tier in one campaign, edited in one place.</li>
        <li>Each extra item from a collection should get a bigger discount, for example 2nd 25% off and 3rd 50% off.</li>
        <li>You also run quantity breaks, spend tiers or gifts and want to manage them together.</li>
      </ul>

      <h2>Set it up in MultiTier Discounts</h2>
      <p>
        In MultiTier Discounts, mix and match is a Quantity Breaks campaign
        that counts all chosen products together, and one campaign holds all
        the tiers. Every plan includes it; the Free plan allows one active
        campaign.
      </p>
      <ol>
        <li>Start a new campaign from the Quantity breaks recipe. Conditions opens with Quantity Breaks.</li>
        <li>In Products, select the products that count together. With none selected, every product in your store counts. Quantity breaks can’t be limited to a collection, so select the products themselves.</li>
        <li>In Quantity counting, keep All chosen products together. A new campaign starts with it. Three different products count as 3, and the tier they reach applies to all of them.</li>
        <li>In Rewards, enter each tier, for example 10% from 3 items and 15% from 5.</li>
        <li>Select Preview and test a cart below, at and above each tier.</li>
        <li>Save the campaign. An inactive campaign gives no discount, so activate it at a quiet time and repeat the test in your own cart and checkout before you announce the offer.</li>
      </ol>
      <p>
        For example, with 10% from 3 items, a cart with two $24 notebooks and
        one $12 notebook has 3 eligible items, so all three get 10% off and $60
        becomes $54. Add two more and all five get the 15% tier. With a fixed
        amount, choose Off every unit in Rewards to discount each item. Once
        per cart line takes the amount off a line one time, whatever its
        quantity.
      </p>
      <p>
        To reward items from one collection, choose Collection Based in
        Conditions instead. The offer starts when a product from the collection
        is in the cart, and in Rewards you can discount the 2nd, 3rd… item from
        the same collection. The Mix and match offer block can show this offer
        on the product page, for example “Buy 2 or more items from Tees”. After
        you save, Turn on in theme editor opens your theme with the offer
        already turned on, so you only click Save there.
      </p>
      <p>
        <a href={`${mtdEducation.guideUrl}#quantity-breaks`}>
          Follow the illustrated quantity breaks steps
        </a>
        . For tiers by order total instead of item count, read the{" "}
        <Link href="/resources/shopify-spend-more-save-more">
          spend more, save more guide
        </Link>
        .
      </p>

      <h2>Check the margin on the cheapest mix</h2>
      <p>
        When cheap and expensive products count together, three of your
        cheapest items get the same rate as three of your most expensive. That
        cheapest cart, right at a tier, is where you give away the most margin.
        Work out your margin on it, and leave out products that can’t carry the
        discount. For tier sizes and boundaries, read the{" "}
        <Link href="/resources/shopify-tiered-discounts">
          tiered discounts guide
        </Link>
        .
      </p>

      <h2>Test before launch</h2>
      <div className="checklist-card">
        <h3>Mix and match test path</h3>
        <ul className="check-list">
          <li>One item below, at and above every tier</li>
          <li>Different products together, and several units of one product</li>
          <li>The same product on two cart lines</li>
          <li>A product that isn’t part of the offer in the same cart</li>
          <li>A sale price or another product discount on an eligible item</li>
          <li>Your most common discount code with the offer</li>
          <li>Cart, checkout and mobile layout show the same result</li>
        </ul>
      </div>

      <div className="article-cta">
        <div>
          <p className="eyebrow">Related product</p>
          <h2>MultiTier Discounts</h2>
          <p>
            Mix and match and quantity tiers, position rules, spend tiers, Buy
            X Get Y and gifts in one Shopify app, applied at checkout with
            Shopify Functions.
          </p>
        </div>
        <TrackedLink
          className="button button-primary"
          href={multiTier.installUrl!}
          eventName="install_intent"
          eventData={{
            product: "multitier-discounts",
            placement: "resource_mix_and_match_cta",
            destination: "shopify_app_store",
          }}
        >
          Install from Shopify
        </TrackedLink>
      </div>
    </ArticleLayout>
  );
}
