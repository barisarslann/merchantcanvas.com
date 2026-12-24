import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { TrackedLink } from "../../components/TrackedLink";
import { mtdEducation, products } from "../../content/site";
import { guideIllustrations } from "../../content/guide-illustrations";
import { pageMetadata } from "../../lib/metadata";

const path = "/resources/shopify-script-tags-deprecation";
const title = "Shopify script tags stop on March 1, 2027";
const description =
  "On March 1, 2027 Shopify stops loading script tags on storefront pages, and it doesn’t plan to warn store owners. Find the discount, gift and upsell widgets that depend on them, and what to turn on.";

export const metadata = pageMetadata(
  "Shopify script tags end March 1, 2027",
  "Shopify stops loading script tags on storefronts on March 1, 2027, with no warning banner. Find which offer widgets depend on them and what to turn on.",
  path,
);

export default function ScriptTagsDeprecationPage() {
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
      illustration={guideIllustrations.spendProgressCart}
      path={path}
      takeaways={[
        "From March 1, 2027 Shopify stops loading script tags on storefront pages. Widgets that an app loads this way stop showing.",
        "Shopify has decided not to show a warning banner for now, so check your apps yourself.",
        "A widget and a discount are separate. Automatic discounts in your Shopify admin still apply at checkout, but shoppers stop seeing the tiers.",
        "The replacement is an app embed or app block that you turn on in the theme editor, on the theme you publish.",
      ]}
    >
      <p className="answer-first">
        On March 1, 2027 Shopify stops loading script tags on storefront pages.
        An app that shows a tier table, a cart progress bar, a gift pop-up or an
        upsell this way will stop showing it that day. Shopify has said it won’t
        show store owners a warning banner for now. Check which of your apps
        still load through script tags, ask their developers what to turn on,
        and test your offers before March.
      </p>

      <h2>What changes, and when</h2>
      <ul>
        <li>
          Since October 1, 2026, apps can’t create or update script tags.
          Existing script tags keep running.
        </li>
        <li>
          On March 1, 2027, Shopify stops adding script tags to storefront
          pages. This applies to every app and every API version. Leftover
          script tag records stop having any effect.
        </li>
        <li>
          The replacement for storefront code is an app embed in a theme app
          extension. App embeds stay off until you turn them on, and only on the
          theme where you turned them on.
        </li>
        <li>
          Script tags on the order status page were retired earlier, on a
          separate schedule.
        </li>
      </ul>
      <p>
        Sources, checked on 24 December 2026: Shopify’s{" "}
        <a href="https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront">
          storefront script tag guide
        </a>{" "}
        and its{" "}
        <a href="https://shopify.dev/changelog/posts/online-store-script-tags-deprecation">
          developer changelog
        </a>
        .
      </p>
      <p>
        This isn’t the same as Shopify Scripts, the checkout scripts that
        stopped on June 30, 2026. For those, see{" "}
        <Link href="/resources/shopify-scripts-replacement">
          how to replace Shopify Scripts discounts
        </Link>
        .
      </p>

      <h2>The widget and the discount are separate</h2>
      <p>
        A widget shows an offer. The discount itself is a separate thing.
        Automatic discounts listed under Discounts in your Shopify admin are
        applied by Shopify at checkout, with or without a widget. When the
        widget disappears, the discount can still apply, but shoppers no longer
        see the next tier, so fewer of them reach it.
      </p>
      <p>
        If an app does its own work in the script, such as adding a gift to the
        cart or entering a code, that work stops too. Ask the developer which
        parts of your offer run in their script.
      </p>

      <h2>How to check your store</h2>
      <ol>
        <li>
          Open your storefront, view the page source (Ctrl+U in Chrome on
          Windows, Option+Command+U on a Mac) and search for “asyncLoad”. The web addresses listed next to it are the
          script tags Shopify adds to your store. Most of them include the
          app’s own domain.
        </li>
        <li>
          In your Shopify admin, open Online Store, then Themes, then Customize
          on your published theme. Open App embeds and see which apps have an
          embed and whether it’s on. An app that shows a widget but has no app
          embed or app block may still use a script tag.
        </li>
        <li>
          Ask each of those app developers two questions: does the app load
          anything through script tags, and what do I need to turn on before
          March 1, 2027?
        </li>
        <li>
          Turn on the app’s embed on your published theme, save, and check
          that the widget still shows. If it shows twice, the old script tag
          is still running. Tell the developer, so they remove it.
        </li>
        <li>
          If you publish a different theme later, turn the embed on again in
          that theme.
        </li>
      </ol>

      <h2>Custom apps and pasted code</h2>
      <p>
        Custom apps created in your Shopify admin can’t use app embeds. Shopify
        says their scripts have to move into your theme, or be rebuilt as a
        real app. Code that an old app pasted into your theme files isn’t a
        script tag, so this change doesn’t stop it. But that code stays in your
        theme after you uninstall the app. App blocks and app embeds are
        different: Shopify removes them when you uninstall the app.
      </p>

      <h2>What to look for in a discount app now</h2>
      <div className="checklist-card">
        <h3>Discount app checklist</h3>
        <ul className="check-list">
          <li>Widgets you add in the theme editor, as app blocks or app embeds</li>
          <li>Discounts that appear under Discounts in your Shopify admin</li>
          <li>The same result in the cart and in checkout</li>
          <li>Works with your cart drawer, not only the cart page</li>
          <li>Nothing left in your theme code after you uninstall</li>
        </ul>
      </div>

      <h2>MultiTier Discounts and script tags</h2>
      <p>
        We make MultiTier Discounts. It doesn’t use script tags. Its storefront
        widgets, such as Quantity Tiers, Cart Progress and the Mix and match
        offer, are app blocks you add in the theme editor. Gift Auto-Add and the
        Cart goal bar are app embeds you turn on under App embeds. The app has
        no permission to create script tags or edit theme files.
      </p>
      <p>
        Its campaigns are Shopify discounts, so they apply at checkout even on
        a page without a widget. If you uninstall, Shopify removes its blocks
        and embeds. To set up a widget, follow the{" "}
        <a href={`${mtdEducation.guideUrl}#widgets`}>MultiTier Discounts guide</a>, or
        see how{" "}
        <Link href="/resources/shopify-spend-more-save-more">
          cart value tiers and the progress bar
        </Link>{" "}
        work.
      </p>

      <h2>Test your offers after the change</h2>
      <div className="checklist-card">
        <h3>Widget test path</h3>
        <ul className="check-list">
          <li>Product page: the tier or offer widget shows</li>
          <li>Cart page and cart drawer: progress and gift messages update</li>
          <li>Add, remove, add again and remove again: no duplicates or stale totals</li>
          <li>A phone-sized screen</li>
          <li>Each currency you sell in</li>
          <li>Checkout shows the same discount as the cart</li>
        </ul>
      </div>

      <h2>Common questions</h2>
      <h3>Will Shopify warn me before March 1, 2027?</h3>
      <p>
        Probably not. Shopify had planned a banner for app users, but its
        storefront guide says it has decided not to show it for now. Script
        tags also don’t appear in the theme editor, so they’re easy to miss.
      </p>
      <h3>Do I need to delete old script tags?</h3>
      <p>
        No. After March 1, 2027 leftover script tag records have no effect.
        Before then, ask the app’s developer to remove theirs once the app
        embed is on, so the widget doesn’t load twice.
      </p>
      <h3>Will my discounts stop working?</h3>
      <p>
        Automatic discounts in your Shopify admin keep applying at checkout.
        What stops is anything that ran in the script: the widget, and any cart
        change the script made. Test the full cart path on your store before
        March.
      </p>
      <h3>Is this the same as Shopify Scripts?</h3>
      <p>
        No. Shopify Scripts were checkout scripts for Shopify Plus, and they
        stopped on June 30, 2026. Script tags load code on storefront pages,
        on any Shopify plan.
      </p>

      <div className="article-cta">
        <div>
          <p className="eyebrow">Related product</p>
          <h2>MultiTier Discounts</h2>
          <p>
            Spend tiers, quantity breaks, Buy X Get Y and automatic gifts in one
            Shopify app, with widgets from the theme editor and no script tags.
            The Free plan includes every standard offer type with one active
            campaign.
          </p>
        </div>
        <TrackedLink
          className="button button-primary"
          href={multiTier.installUrl!}
          eventName="install_intent"
          eventData={{
            product: "multitier-discounts",
            placement: "resource_script_tags_cta",
            destination: "shopify_app_store",
          }}
        >
          Install from Shopify
        </TrackedLink>
      </div>
    </ArticleLayout>
  );
}
