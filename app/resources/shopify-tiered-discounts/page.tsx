import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { TrackedLink } from "../../components/TrackedLink";
import { mtdEducation, products } from "../../content/site";
import { guideIllustrations } from "../../content/guide-illustrations";
import { pageMetadata } from "../../lib/metadata";

const path = "/resources/shopify-tiered-discounts";
const title = "How to create tiered discounts in Shopify";
const description =
  "A tiered discount gives a bigger reward as the cart grows. Choose what the tiers count, build them with Shopify's own discounts or an app, and test every boundary before launch.";

export const metadata = pageMetadata(
  "Create tiered discounts in Shopify",
  "How to set up tiered discounts in Shopify: one automatic discount per tier, when an app is the better fit, quantity versus spend tiers, and what to test.",
  path,
);

export default function TieredDiscountsPage() {
  const multiTier = products["multitier-discounts"];

  return (
    <ArticleLayout
      title={title}
      description={description}
      category="Promotion operations"
      readingTime="6 min read"
      reviewed="30 December 2026"
      reviewedIso="2026-12-30"
      published="28 November 2026"
      publishedIso="2026-11-28"
      illustration={guideIllustrations.quantityBreaks}
      path={path}
      takeaways={[
        "Decide what the tiers count: units of one product, spend, or item position.",
        "A single Shopify discount has one threshold; build tiers as one automatic discount per tier.",
        "When tiers can't combine, Shopify applies the best discount for the cart.",
        "Test one step below, at and above every tier boundary, with and without discount codes.",
      ]}
    >
      <p className="answer-first">
        A tiered discount gives a bigger reward as the cart grows, for example
        10% off two units and 15% off three or more, or $10 off at $75 and $25
        off at $150. A single Shopify discount has one minimum purchase
        requirement, so Shopify has no built-in tiered discount. You can build
        simple tiers with one automatic discount per tier and let Shopify apply
        the best one. For more than that, Shopify’s own help points to discount
        apps.
      </p>

      <h2>First decide what the tiers count</h2>
      <div className="article-table" role="table" aria-label="Ways to count tiered discounts">
        <div role="row" className="article-table-head">
          <span role="columnheader">Tiers count</span>
          <span role="columnheader">Example</span>
          <span role="columnheader">Watch for</span>
        </div>
        <div role="row">
          <span role="cell">Units of the same product</span>
          <span role="cell">2 units 10% off, 3 or more 15% off</span>
          <span role="cell">Whether different products add up to a tier</span>
        </div>
        <div role="row">
          <span role="cell">Spend on eligible items</span>
          <span role="cell">$10 off at $75, $25 off at $150</span>
          <span role="cell">Shipping, tax and excluded items</span>
        </div>
        <div role="row">
          <span role="cell">Item position</span>
          <span role="cell">Second item 30% off, third item 40% off</span>
          <span role="cell">Which item counts as second when prices differ</span>
        </div>
      </div>
      <p>
        Pick one before you configure anything, and use the same words on the
        product page and in the cart. If the offer is about the second and third
        items, read the{" "}
        <Link href="/resources/shopify-second-item-discount">
          2nd and 3rd item discount guide
        </Link>{" "}
        instead.
      </p>

      <h2>Tiered discounts with Shopify’s own discounts</h2>
      <p>
        An amount off discount can require a minimum purchase amount or a
        minimum quantity of items. Each discount holds one requirement, so each
        tier becomes its own automatic discount:
      </p>
      <ol>
        <li>Create an automatic amount off discount for the first tier, for example 10% off with a minimum quantity of 2.</li>
        <li>Create a second automatic discount for the next tier, for example 15% off with a minimum quantity of 3.</li>
        <li>Use the same products or collections in every tier.</li>
        <li>In Combinations, don’t let the tier discounts combine with each other. If they can combine, Shopify can apply more than one tier to the same cart.</li>
      </ol>
      <p>
        When several discounts qualify but can’t combine, Shopify applies the
        best discount for the customer’s cart. A cart with three units then gets
        15%, not 10% plus 15%. The minimum purchase amount counts product prices
        only, not shipping or taxes. A store can have up to 25 active automatic
        discounts, and discounts created by apps count toward that number.{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-combinations">
          Read Shopify’s discount combinations page
        </a>.
      </p>
      <p>
        If a shopper also enters a discount code, both apply only when each
        discount is set to combine with the other’s type. Otherwise Shopify
        keeps the better one for that cart, so test your most common code with
        every tier.
      </p>

      <h2>When an app is the better fit</h2>
      <p>
        Shopify’s discount types page points stores that need tiered discounts,
        multi-step logic or custom eligibility to discount apps, or to Checkout
        Blocks on Shopify Plus. An app is usually worth it when:
      </p>
      <ul>
        <li>You want every tier in one campaign, edited in one place.</li>
        <li>The product page or cart should tell shoppers what the next tier needs.</li>
        <li>Different currencies need their own thresholds instead of one converted amount.</li>
        <li>A tier should add free shipping or a gift, not only a percentage.</li>
        <li>You need several tiered offers and the 25-discount limit gets close.</li>
      </ul>

      <h2>Set it up in MultiTier Discounts</h2>
      <p>
        In MultiTier Discounts, the tiers live inside one campaign, and one
        campaign uses one active slot however many tiers it has. Every plan
        includes these campaign types; the Free plan allows one active campaign.
      </p>
      <p>
        <strong>Quantity tiers.</strong> Choose Quantity Breaks, select the
        product in Conditions, and set a minimum quantity on each tier, for
        example 2 units at 10% and 3 at 15%. The highest matching tier wins; the
        percentages are not added together. With an $18 product, two units cost
        $32.40, three cost $45.90 and four cost $61.20 before tax and shipping.
        This is example arithmetic, not a customer result.
      </p>
      <p>
        <strong>Spend tiers.</strong> Use a cart-value reward and enter a
        minimum for each tier, with an optional maximum. Amounts are not
        converted between currencies: enter each supported currency’s
        threshold. A tier can also add a shipping discount, where 100 means free
        shipping. Percentage tiers can{" "}
        <Link href="/resources/shopify-spend-more-save-more#leave-items-out">
          leave out used, sale or demo items
        </Link>.
      </p>
      <p>
        <a href={`${mtdEducation.guideUrl}#quantity-breaks`}>
          Follow the illustrated quantity-break setup
        </a>{" "}or the{" "}
        <a href={`${mtdEducation.guideUrl}#cart-value`}>
          cart-value and currency steps
        </a>.
      </p>

      <h2>Different products in one cart</h2>
      <p>
        A new Quantity Breaks campaign counts All chosen products together, so
        one unit each of three different products reaches a three-unit tier. The{" "}
        <Link href="/resources/shopify-mix-and-match-discount">
          mix and match guide
        </Link>{" "}
        covers this setup. If only units of the same product should count,
        choose Each product on its own in Quantity counting. Three units of one
        variant then reach the tier and three different products do not.
        Shopify can split the same variant into separate lines, and each line
        counts by itself, so test that cart too.
      </p>

      <h2>Check the margin at every tier</h2>
      <p>
        The least profitable cart usually sits right at a boundary: exactly
        three units of the cheapest eligible product, or a cart just over the
        spend threshold. Work out the margin there, not only for the headline
        example, and decide whether the tiers may combine with other product,
        order or shipping discounts.
      </p>

      <h2>Test before launch</h2>
      <div className="checklist-card">
        <h3>Tiered discount test path</h3>
        <ul className="check-list">
          <li>One step below, at and above every tier</li>
          <li>Lower the quantity or remove an item: the tier drops as expected</li>
          <li>Different eligible products in one cart</li>
          <li>An ineligible or excluded product in the cart</li>
          <li>Your most common discount code with each tier</li>
          <li>Another automatic discount running at the same time</li>
          <li>Each currency or market you sell in</li>
          <li>Product page, cart, mobile layout and checkout show the same result</li>
        </ul>
      </div>

      <div className="article-cta">
        <div>
          <p className="eyebrow">Related product</p>
          <h2>MultiTier Discounts</h2>
          <p>
            Quantity tiers, spend tiers, position rules, Buy X Get Y and gifts
            in one Shopify app, applied at checkout with Shopify Functions.
          </p>
        </div>
        <TrackedLink
          className="button button-primary"
          href={multiTier.installUrl!}
          eventName="install_intent"
          eventData={{
            product: "multitier-discounts",
            placement: "resource_tiered_cta",
            destination: "shopify_app_store",
          }}
        >
          Install from Shopify
        </TrackedLink>
      </div>
    </ArticleLayout>
  );
}
