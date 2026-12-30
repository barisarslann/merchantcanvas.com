import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { TrackedLink } from "../../components/TrackedLink";
import { mtdEducation, products } from "../../content/site";
import { guideIllustrations } from "../../content/guide-illustrations";
import { pageMetadata } from "../../lib/metadata";

const path = "/resources/shopify-spend-more-save-more";
const title = "Spend more, save more: cart value tiers in Shopify";
const description =
  "Give $10 off at $75 and $25 off at $150, or free shipping over an amount. Build the tiers with Shopify's own discounts, keep them from stacking, and test every boundary.";

export const metadata = pageMetadata(
  "Spend more, save more discounts in Shopify",
  "How to set up spend more, save more in Shopify: one order discount per tier, stopping tiers from stacking, what counts toward the minimum, and what to test.",
  path,
);

export default function SpendMoreSaveMorePage() {
  const multiTier = products["multitier-discounts"];

  return (
    <ArticleLayout
      title={title}
      description={description}
      category="Promotion operations"
      readingTime="6 min read"
      reviewed="30 December 2026"
      reviewedIso="2026-12-30"
      published="21 December 2026"
      publishedIso="2026-12-21"
      illustration={guideIllustrations.spendProgressCart}
      path={path}
      takeaways={[
        "Each Shopify discount holds one minimum, so each spend tier is its own automatic discount.",
        "Don’t let the tiers combine with each other, or a big cart gets every tier at once.",
        "The minimum counts product prices, not shipping or taxes, and product discounts can push a cart back under it.",
        "Tell shoppers in the cart how much more they need to spend.",
      ]}
    >
      <p className="answer-first">
        Spend more, save more gives a bigger discount as the order grows, for
        example $10 off at $75 and $25 off at $150. Shopify has no single
        tiered order discount. You build one amount off order discount per tier
        and stop them from combining, and Shopify applies the best one. For
        all tiers in one campaign, separate amounts per currency and a progress
        message in the cart, use an app.
      </p>
      <p>
        We make <Link href="/apps/multitier-discounts">MultiTier Discounts</Link>, an app that keeps every spend tier in one
        campaign and shows shoppers how much more they need to spend. The Free
        plan includes both, with one active campaign at a time and no order or
        revenue limit. See how it compares with{" "}
        <Link href="/resources/free-shopify-discount-apps">
          nine other free discount apps
        </Link>.
      </p>

      <h2>Pick the reward for each tier</h2>
      <div className="article-table" role="table" aria-label="Rewards for spend tiers">
        <div role="row" className="article-table-head">
          <span role="columnheader">Reward</span>
          <span role="columnheader">Example</span>
          <span role="columnheader">Watch for</span>
        </div>
        <div role="row">
          <span role="cell">Fixed amount off the order</span>
          <span role="cell">$10 off at $75, $25 off at $150</span>
          <span role="cell">A $149 cart still gets only $10</span>
        </div>
        <div role="row">
          <span role="cell">Percentage off the order</span>
          <span role="cell">10% off at $100, 15% off at $200</span>
          <span role="cell">The discount grows with every item added</span>
        </div>
        <div role="row">
          <span role="cell">Free shipping</span>
          <span role="cell">Free shipping over $50</span>
          <span role="cell">Only one shipping discount applies per order</span>
        </div>
      </div>

      <h2>Spend tiers with Shopify’s own discounts</h2>
      <ol>
        <li>In your Shopify admin, go to Discounts, create an Amount off orders discount and choose Automatic discount.</li>
        <li>Enter the discount value, for example a fixed amount of $10.</li>
        <li>In Minimum requirements, choose Minimum purchase amount and enter $75.</li>
        <li>In Combinations, don’t let it combine with other order discounts.</li>
        <li>Repeat for the next tier, for example $25 off with a minimum of $150.</li>
      </ol>
      <p>
        When several discounts qualify but can’t combine, Shopify applies the
        best one for the cart, so a $160 cart gets $25 off. If the tiers are
        allowed to combine, Shopify applies both and the same cart gets $35
        off. Percentage order discounts that combine are each calculated on the
        subtotal, so 10% and 15% become 25%. A store can have up to 25 active
        automatic discounts, and app discounts count toward that number.{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-combinations">
          Read Shopify’s discount combinations page
        </a>.
      </p>

      <h2>What counts toward the minimum</h2>
      <p>
        The minimum purchase amount counts product prices only, not shipping
        or taxes. For an order discount, the cart has to reach the minimum both
        before and after product discounts. A product discount running at the
        same time can bring a $78 cart under a $75 minimum, and the tier no
        longer applies. Order discounts are calculated after product discounts,
        and shipping discounts come last.{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-types/percentage-fixed-amount">
          Read Shopify’s amount off discounts page
        </a>.
      </p>

      <h2>Tell shoppers what the next tier needs</h2>
      <p>
        A spend tier only changes behavior if shoppers know it is there. The
        cart should say how much is left, for example “Spend $26 more to unlock
        your reward”, and the same thresholds should appear on the product
        page and in any banner. Shopify’s discount settings don’t add this
        message to your theme; it takes a theme edit or an app.
      </p>

      <h2>When an app is the better fit</h2>
      <p>An app is usually worth it when:</p>
      <ul>
        <li>You want every tier in one campaign, edited in one place.</li>
        <li>The cart should show how much more the shopper needs to spend.</li>
        <li>Each currency needs its own threshold instead of one converted amount.</li>
        <li>A tier should add free shipping or a gift, not only a discount.</li>
        <li>Used, sale or demo items should stay out of the offer.</li>
      </ul>

      <h2>Set it up in MultiTier Discounts</h2>
      <p>
        In MultiTier Discounts, spend tiers are a Tiered discount campaign with
        the Cart value condition, and one campaign holds all the tiers. Every
        plan includes it; the Free plan allows one active campaign.
      </p>
      <ol>
        <li>Create a Tiered discount campaign and choose Cart value in Conditions.</li>
        <li>In Rewards, enter each tier’s minimum and discount, for example 10% from $50. The maximum is optional; left blank, the tier has no upper spend limit.</li>
        <li>For other currencies, open Currency-specific thresholds and enter each amount, for example CA$70 beside US$50. Amounts are not converted, and a currency without a threshold doesn’t qualify.</li>
        <li>For free shipping on a tier, turn on Add shipping discount to this tier and enter 100.</li>
        <li>In the theme editor, add the Cart Progress block to the cart template so shoppers see the amount still needed.</li>
        <li>Select Preview and test a cart below, at and above each minimum.</li>
        <li>Save the campaign. An inactive campaign gives no discount, so activate it at a quiet time and repeat the test in your own cart and checkout before you announce the offer.</li>
      </ol>
      <p>
        In our demo store, a campaign gives 10% off from $36. With one $24
        notebook in the cart, Cart Progress asks for $12 more. Adding a $12
        notebook reaches $36, the 10% applies and the shopper pays $32.40. The
        bar keeps the reward unlocked even though the discounted amount is
        below $36. MultiTier Discounts counts the campaign’s eligible products,
        not shipping, tax or a crossed-out compare-at price.
      </p>
      <p>
        <a href={`${mtdEducation.guideUrl}#cart-value`}>
          Follow the illustrated cart value and currency steps
        </a>. For a free product above an amount instead of a discount, read
        the{" "}
        <Link href="/resources/shopify-free-gift-with-purchase">
          free gift with purchase guide
        </Link>.
      </p>

      <h2 id="leave-items-out">Leave out used, sale or demo items</h2>
      <p>
        Shopify’s Amount off orders discount has no setting that leaves items
        out. With Shopify’s own discounts, use Amount off products for a
        collection that holds only the items in the offer. Only those items
        then count toward the minimum purchase amount.
      </p>
      <p>
        In MultiTier Discounts, a new Cart value campaign with percentage tiers
        can leave items out:
      </p>
      <ol>
        <li>In Rewards, under Discounted items, choose All products except these and pick the collections or products to leave out. To name the items in the offer instead, choose Only these products and collections.</li>
        <li>By default, only the discounted items count toward each minimum. To count the other items too, select Count excluded items toward the spending threshold.</li>
        <li>Check that every used or sale item really is in an excluded collection. Search your products for words such as “used” or “demo”, and add the ones that are missing.</li>
        <li>Test one new item, one excluded item and a cart with both.</li>
      </ol>
      <p>
        For example, with 10% off from $100, a cart with a $120 new item and an
        $80 demo item gets $12 off. The demo item stays at full price and does
        not count toward the $100. With the $80 demo item and a $60 new item,
        there is no discount.
      </p>
      <p>
        This choice works with percentage tiers only, without a shipping reward
        or a maximum discount, and you make it when you create the campaign.
        Cart Progress doesn’t show a campaign that leaves items out, so describe
        the offer in a banner or on the product page yourself.
      </p>

      <h2>Check the margin at each threshold</h2>
      <p>
        The most expensive cart for you is the one that just reaches a tier.
        $10 off a $75 cart is about 13% off; $25 off a $150 cart is about 17%.
        Work out your margin at those exact amounts. If most orders already
        pass the first threshold, it rewards what shoppers would spend anyway;
        set it a little above your usual order instead. For tiers by quantity
        or item position, read the{" "}
        <Link href="/resources/shopify-tiered-discounts">
          tiered discounts guide
        </Link>.
      </p>

      <h2>Test before launch</h2>
      <div className="checklist-card">
        <h3>Spend tier test path</h3>
        <ul className="check-list">
          <li>One cent below, at and just above every threshold</li>
          <li>A cart between two tiers</li>
          <li>A sale or product discount that lowers the subtotal</li>
          <li>An item the offer should leave out, alone and with eligible items</li>
          <li>Your most common discount code with each tier</li>
          <li>Each currency or market you sell in</li>
          <li>A free shipping tier with a real address and delivery rates</li>
          <li>Cart message, checkout and mobile layout show the same result</li>
        </ul>
      </div>

      <div className="article-cta">
        <div>
          <p className="eyebrow">Related product</p>
          <h2>MultiTier Discounts</h2>
          <p>
            Spend tiers with currency thresholds and a cart progress bar,
            quantity tiers, position rules, Buy X Get Y and gifts in one
            Shopify app, applied at checkout with Shopify Functions.
          </p>
        </div>
        <TrackedLink
          className="button button-primary"
          href={multiTier.installUrl!}
          eventName="install_intent"
          eventData={{
            product: "multitier-discounts",
            placement: "resource_spend_more_cta",
            destination: "shopify_app_store",
          }}
        >
          Install from Shopify
        </TrackedLink>
      </div>
    </ArticleLayout>
  );
}
