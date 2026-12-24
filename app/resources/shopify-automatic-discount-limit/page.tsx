import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { TrackedLink } from "../../components/TrackedLink";
import { mtdEducation, products } from "../../content/site";
import { guideIllustrations } from "../../content/guide-illustrations";
import { pageMetadata } from "../../lib/metadata";

const path = "/resources/shopify-automatic-discount-limit";
const title = "How to stay under Shopify’s 25 automatic discount limit";
const description =
  "Shopify allows 25 automatic discounts at a time, and discounts from apps count too. See what takes a slot, why tiers fill the list fast, and five ways to make room.";

export const metadata = pageMetadata(
  "Shopify’s 25 automatic discount limit",
  "Shopify allows up to 25 automatic discounts at once, app discounts included. See what counts, why tiers use slots fast, and how to stay under the limit.",
  path,
);

export default function AutomaticDiscountLimitPage() {
  const multiTier = products["multitier-discounts"];

  return (
    <ArticleLayout
      title={title}
      description={description}
      category="Promotion operations"
      readingTime="6 min read"
      reviewed="24 December 2026"
      reviewedIso="2026-12-24"
      published="24 December 2026"
      publishedIso="2026-12-24"
      illustration={guideIllustrations.quantityBreaks}
      path={path}
      takeaways={[
        "A store can have up to 25 automatic discounts active or scheduled during the same period. Discounts from apps count toward the same 25.",
        "Installing another discount app doesn’t add slots. Forum answers about a separate limit of 5 app discounts are from before November 2024.",
        "In Shopify’s own discounts each tier is a separate discount, so tiers for each product fill the list quickly.",
        "To stay under it, count what takes a slot, keep each offer’s tiers in one discount, group products that share a rule, end old offers and use codes for one-off offers.",
      ]}
    >
      <p className="answer-first">
        Shopify lets a store have up to 25 automatic discounts that are active
        or scheduled during the same period, and discounts from apps count
        toward that number. Another app won’t give you more. What helps is
        using fewer slots: keep all tiers of an offer in one discount, group
        products that share a rule, give seasonal offers an end date, and use
        discount codes for one-off offers.
      </p>

      <h2>What Shopify says</h2>
      <ul>
        <li>
          A store can have up to 25 automatic discounts that are active or
          scheduled during the same period, including discounts from apps.
        </li>
        <li>
          Scheduled discounts count, not only the ones running today.
        </li>
        <li>
          Discount codes are a separate method. A customer can use up to 5
          product or order discount codes and 1 shipping discount code on the
          same order.
        </li>
        <li>
          If a store has reached the limit, some automatic discounts might not
          apply. Shopify’s advice is to review your active automatic discounts
          and deactivate the ones you no longer need.
        </li>
        <li>
          Until November 2024, discounts from apps had their own limit of 5.
          Forum answers that mention it are out of date.
        </li>
      </ul>
      <p>
        Sources, checked on 24 December 2026: Shopify Help Center pages on{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts">
          automatic discounts
        </a>{" "}
        and{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-combinations">
          combining discounts
        </a>
        , and Shopify’s{" "}
        <a href="https://changelog.shopify.com/posts/increased-limits-for-automatic-app-based-discounts">
          November 2024 changelog post
        </a>
        .
      </p>

      <h2>Why stores run out</h2>
      <p>
        In Shopify’s own discounts, an automatic discount has one minimum: a
        quantity or an amount. A three-tier offer, such as 10% off 2 items,
        15% off 3 and 20% off 5, takes three automatic discounts. See{" "}
        <Link href="/resources/shopify-tiered-discounts">
          how tiers work in Shopify
        </Link>
        .
      </p>
      <p>
        A Shopify minimum quantity counts the selected items together. If each
        product has to reach its tier on its own, for example 3 of the same
        candle, each product needs its own discount for each tier. Eight
        products with three tiers each is 24 automatic discounts. Add free
        shipping over $75 and the store is at 25 before any seasonal sale or
        gift app.
      </p>

      <h2>Find what’s using your 25</h2>
      <ol>
        <li>In your Shopify admin, open Discounts.</li>
        <li>
          Filter by status Active and method Automatic. Then check the
          Scheduled ones too.
        </li>
        <li>Discounts from apps appear in the same list.</li>
        <li>
          For each one, ask two questions: is this offer still running, and
          does it need to apply automatically?
        </li>
      </ol>

      <h2>Five ways to stay under 25</h2>
      <ol>
        <li>
          <strong>Keep each offer’s tiers in one discount.</strong> Shopify’s
          own discounts can’t do this, but an app discount can hold several
          tiers and still count as one. Ask the developer of your discount app
          how its discounts count.
        </li>
        <li>
          <strong>Group products that share a rule.</strong> If shoppers can
          mix items, put the products in a collection and use one discount per
          tier for the whole collection, not one per product. See{" "}
          <Link href="/resources/shopify-mix-and-match-discount">
            mix and match discounts
          </Link>
          .
        </li>
        <li>
          <strong>Give seasonal offers an end date.</strong> Scheduled
          discounts count too. An end date stops an offer taking a slot once
          it’s over, and you can deactivate offers you no longer run.
        </li>
        <li>
          <strong>Use discount codes for one-off offers.</strong> A code for a
          newsletter, a partner or a single customer isn’t an automatic
          discount, so it doesn’t take one of the 25.
        </li>
        <li>
          <strong>Clear out discounts from apps you no longer use.</strong>{" "}
          Check the list for discounts an app made, and remove the ones you
          don’t need.
        </li>
      </ol>

      <h2>How MultiTier Discounts counts</h2>
      <p>
        We make MultiTier Discounts. Each campaign is one Shopify discount with
        all of its tiers inside it, so an automatic campaign uses one of the
        25 slots, however many tiers it has.
      </p>
      <ul>
        <li>
          Quantity breaks can count each cart line separately. A cart line is
          one variant, and each line reaches its tier on its own. One campaign
          with three tiers can cover many products, where Shopify’s own
          discounts would need one discount per product for each tier. Every
          product in a campaign shares its tiers. A different set of tiers is
          another campaign, and another slot.
        </li>
        <li>A code campaign is a discount code, not an automatic discount.</li>
        <li>
          An inactive campaign doesn’t take a slot. When you stop a campaign
          or save it as an inactive draft, its Shopify discount isn’t active
          or scheduled.
        </li>
        <li>
          If your store already has 25, the app tells you when you save or
          turn on a campaign, with a link to Discounts.
        </li>
        <li>
          On the Pro plan, “unlimited campaigns” means the app sets no cap.
          Shopify’s limit of 25 still applies to automatic campaigns.
        </li>
      </ul>
      <p>
        To set up quantity breaks, follow the{" "}
        <a href={`${mtdEducation.guideUrl}#quantity-breaks`}>MultiTier Discounts guide</a>{" "}
        or read the{" "}
        <Link href="/resources/shopify-quantity-breaks-guide">
          quantity breaks guide
        </Link>
        .
      </p>

      <div className="checklist-card">
        <h3>Before you add another automatic discount</h3>
        <ul className="check-list">
          <li>How many automatic discounts are active or scheduled right now</li>
          <li>Whether the offer fits into a discount or campaign you already have</li>
          <li>Whether it needs to be automatic, or a code would do</li>
          <li>An end date, if the offer is seasonal</li>
          <li>Combination settings on both discounts, if they should stack</li>
          <li>A test cart after you turn it on</li>
        </ul>
      </div>

      <h2>Common questions</h2>
      <h3>Do discount codes count toward the 25?</h3>
      <p>
        The 25 is a limit on automatic discounts. Discount codes are a separate
        method with their own rule: a customer can use up to 5 product or order
        codes and 1 shipping code on the same order.
      </p>
      <h3>Will another discount app give me more slots?</h3>
      <p>
        No. Shopify counts discounts from apps in the same 25. An app can only
        help by fitting more into each discount.
      </p>
      <h3>I read that apps are limited to 5. Is that still true?</h3>
      <p>
        No. That was Shopify’s limit for app discounts until November 2024.
        Today discounts from apps are part of the store’s 25.
      </p>
      <h3>Do scheduled discounts count?</h3>
      <p>
        Yes. Shopify counts automatic discounts that are active or scheduled
        during the same period.
      </p>
      <h3>What happens if I reach the limit?</h3>
      <p>
        Shopify says some automatic discounts might not apply. Deactivate the
        ones you no longer need, then test a cart to check that the right
        discounts apply.
      </p>

      <div className="article-cta">
        <div>
          <p className="eyebrow">Related product</p>
          <h2>MultiTier Discounts</h2>
          <p>
            Quantity breaks, spend tiers, Buy X Get Y and automatic gifts in one
            Shopify app. Each campaign is one Shopify discount, however many
            tiers it has. The Free plan includes every standard offer type with
            one active campaign.
          </p>
        </div>
        <TrackedLink
          className="button button-primary"
          href={multiTier.installUrl!}
          eventName="install_intent"
          eventData={{
            product: "multitier-discounts",
            placement: "resource_discount_limit_cta",
            destination: "shopify_app_store",
          }}
        >
          Install from Shopify
        </TrackedLink>
      </div>
    </ArticleLayout>
  );
}
