import Link from "next/link";
import { ArticleLayout } from "../../components/ArticleLayout";
import { TrackedLink } from "../../components/TrackedLink";
import { mtdEducation, products } from "../../content/site";
import { guideIllustrations } from "../../content/guide-illustrations";
import { pageMetadata } from "../../lib/metadata";

const path = "/resources/shopify-second-item-discount";
const title = "How to discount the 2nd and 3rd item on Shopify";
const description =
  "Give the second item one discount and the third item another. See when Shopify's own discount is enough, what each cart should cost, and how to set it up so that repeated units count too.";

export const metadata = pageMetadata(
  "Discount the 2nd and 3rd item on Shopify",
  "How to give 30% off the 2nd item and 50% off the 3rd in a Shopify cart: when Buy X Get Y is enough, example carts, setup steps and tests.",
  path,
);

export default function SecondItemDiscountPage() {
  const multiTier = products["multitier-discounts"];

  return (
    <ArticleLayout
      title={title}
      description={description}
      category="Promotion operations"
      readingTime="7 min read"
      reviewed="30 December 2026"
      reviewedIso="2026-12-30"
      published="19 November 2026"
      publishedIso="2026-11-19"
      illustration={guideIllustrations.quantityBreaks}
      path={path}
      takeaways={[
        "Shopify's own Buy X Get Y discount can cover one simple second-item offer.",
        "Use position rules when the second and third items need different rewards.",
        "Decide which item is the second: the cheaper one, the more expensive one, or the one added second.",
        "Test carts with repeated units and with more items than you have tiers.",
      ]}
    >
      <p className="answer-first">
        To discount the second or third item in a Shopify cart, you need a rule
        that puts the items in order and gives each position its own reward.
        Shopify’s own Buy X Get Y discount covers a simple version: in an
        automatic discount where the customer buys and gets from the same
        product or collection, Shopify discounts the lower-priced item. For
        different rewards, such as 30% off the second item and 50% off the
        third, use a position rule in an app.
      </p>
      <p>
        We make <Link href="/apps/multitier-discounts">MultiTier Discounts</Link>, an app that gives the second, third and later
        items their own discount across the whole store. The Free plan includes
        it, with one active campaign at a time and no order or revenue limit.
        See how it compares with{" "}
        <Link href="/resources/free-shopify-discount-apps">
          nine other free discount apps
        </Link>.
      </p>

      <h2>30% off the second item, 50% off the third: what each cart costs</h2>
      <p>
        In this example the most expensive item counts as the first and stays at
        full price.
      </p>
      <div className="article-table" role="table" aria-label="Example carts with 30% off the second item and 50% off the third">
        <div role="row" className="article-table-head">
          <span role="columnheader">Cart</span>
          <span role="columnheader">Discount</span>
          <span role="columnheader">Total</span>
        </div>
        <div role="row">
          <span role="cell">One $30 item</span>
          <span role="cell">None</span>
          <span role="cell">$30</span>
        </div>
        <div role="row">
          <span role="cell">$30 and $20</span>
          <span role="cell">$6 off the $20 item</span>
          <span role="cell">$44</span>
        </div>
        <div role="row">
          <span role="cell">$30, $20 and $10</span>
          <span role="cell">$6 off the $20 item, $5 off the $10 item</span>
          <span role="cell">$49</span>
        </div>
        <div role="row">
          <span role="cell">$40, $30, $20 and $10</span>
          <span role="cell">$9 off the $30 item, $10 off the $20 item</span>
          <span role="cell">$81</span>
        </div>
        <div role="row">
          <span role="cell">Three units of one $20 item</span>
          <span role="cell">$6 off one unit, $10 off another</span>
          <span role="cell">$44</span>
        </div>
      </div>
      <p>
        The shopper can add the items in any order and pays the same. A fourth
        item stays at full price unless you add a tier for it. These are example
        calculations before tax and shipping, not customer results.
      </p>

      <h2>First decide which item is the second</h2>
      <p>
        With two different items in the cart, “the second item” can mean
        different things. Choose one before you configure anything, and use the
        same words on the product page.
      </p>
      <div className="article-table" role="table" aria-label="Ways to choose the second item">
        <div role="row" className="article-table-head">
          <span role="columnheader">The second item is</span>
          <span role="columnheader">Order items by</span>
          <span role="columnheader">Cart with a $30 and a $20 item</span>
        </div>
        <div role="row">
          <span role="cell">The cheaper item</span>
          <span role="cell">Price, high to low</span>
          <span role="cell">The $20 item gets the reward</span>
        </div>
        <div role="row">
          <span role="cell">The more expensive item</span>
          <span role="cell">Price, low to high</span>
          <span role="cell">The $30 item gets the reward</span>
        </div>
        <div role="row">
          <span role="cell">The item added second</span>
          <span role="cell">Cart order</span>
          <span role="cell">Depends on what the shopper added first</span>
        </div>
      </div>
      <p>
        Rewarding the cheaper item keeps the discount on the lower price.
        Rewarding the more expensive item costs more on every mixed cart: with
        30% and 50% on the $30, $20 and $10 cart, ordering from low to high
        gives $21 off instead of $11.
      </p>

      <h2>When Shopify’s own discount is enough</h2>
      <p>
        A Shopify Buy X Get Y discount lets the customer buy qualifying items
        and get other items at a percentage off, an amount off, or free. In an
        automatic discount where the “buys” and “gets” sections use the same
        product or collection, Shopify discounts the lower-priced item the
        customer chooses. The discounted item is never added to the cart for
        the shopper.
      </p>
      <p>
        If your offer is one reward on the cheaper of two items from one
        collection, try this first. You may not need an app. One Buy X Get Y
        discount holds one reward, though, so it can’t give the second item 30%
        off and the third 50% off.{" "}
        <a href="https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y">
          Read Shopify’s Buy X Get Y help page
        </a>.
      </p>

      <h2>When you need position rules</h2>
      <ul>
        <li>The second and third items get different rewards, for example 30% and 50%.</li>
        <li>You want to choose the order: price high to low, price low to high, or cart order.</li>
        <li>Only some products, variants, collections or tags should fill a position.</li>
        <li>Each position should show its own discount message in the cart and at checkout.</li>
        <li>The offer needs customer or country targeting, a schedule, or usage limits.</li>
      </ul>

      <h2>Set it up in MultiTier Discounts</h2>
      <ol>
        <li>Create a campaign from the recipe “2nd item 50% off”. In Conditions, leave “Which products count?” on “All products”. If another active campaign already discounts specific products, the app may leave those products out of this one automatically, so check them in your cart test.</li>
        <li>In Rewards, set “Tier 1 — item 2” to 30%. Select Add tier and set “Tier 2 — item 3” to 50%.</li>
        <li>Under Quantity and Sorting, keep the order on Price: High to Low and Maximum discounted quantity per product at 1.</li>
        <li>Select Preview, add products and compare the totals with the table above.</li>
        <li>Save and activate the campaign. An inactive campaign gives no discount, so repeat the test in your own cart and checkout before you announce the offer.</li>
      </ol>
      <p>
        To limit the offer to one collection, answer “Which products count?”
        with “Products in a collection” and select the collection. Every tier
        then uses it. On the product page, the app’s Mix and match offer block
        can show the offer.{" "}
        <a href={`${mtdEducation.guideUrl}#quantity-breaks`}>
          Follow the illustrated price-position setup
        </a>.
      </p>

      <h2>First item at full price, all later items discounted</h2>
      <p>
        Give each later item its own tier with the same reward. With $25 items,
        $10 off items 2 to 5 makes each of them $15, so three items cost $55.
        Items after your last tier are full price again. Add as many tiers as
        the number of items you want to cover.
      </p>
      <p>
        For a percentage on products you select yourself, one tier is enough:
        set “After the last item” to “Keep the last rate”, and items 2 to 20
        all get the same percentage.
      </p>

      <h2>Every second item at half price</h2>
      <p>
        On its own, “2nd item 50% off” discounts one item per order. To give
        half price on items 2, 4, 6 and so on, let the offer repeat:
      </p>
      <ol>
        <li>Create a campaign from the recipe “2nd item 50% off”.</li>
        <li>In Conditions, answer “Which products count?” with “Only products I choose”. Select up to 100 products or variants.</li>
        <li>Set “After the last item” to “Repeat from the start (first 20 items)”. The form then shows which items get the discount.</li>
        <li>Save and activate the campaign, then test carts with two, three and four items.</li>
      </ol>
      <p>
        All units of the products you chose are counted together, starting with
        the most expensive. With items at $40, $30, $20 and $10, the $30 and
        $10 items are half price and the cart costs $80. Other products in the
        cart don’t take a position and stay at full price.
      </p>
      <p>
        Repeating works with percentages only, and items after the 20th stay at
        full price. The app’s product page blocks don’t show this offer yet, so
        describe it there yourself.
      </p>

      <h2>Discount the first item too</h2>
      <p>
        For an offer such as 40% off the first item and 60% off the others,
        price tiers don’t fit, because item 1 always stays at full price. Start
        from the recipe “1st item 20% off, 2nd item 30% off” instead and set
        five positions: 40%, 60%, 60%, 60% and 60%. Items at $30, $20 and $10
        then cost $30 in total.
      </p>
      <p>
        The app calls this Discount each unit by position. It has up to five
        positions and works with percentages only. It can count all products, or
        up to 100 products or variants that you select. The app’s product page
        blocks don’t show this offer yet, so describe it there yourself.
      </p>

      <h2>Two units of the same item</h2>
      <p>
        Two units of one product can fill two positions. With the “2nd item 50%
        off” recipe, two units of an $18 item cost $27. Three cost $45, because
        only one unit is discounted.
      </p>
      <p>
        Different products fill the positions first. With two units of a $30
        item and one $20 item, the $20 item gets the reward and the cart costs
        $70. To give it to the second $30 unit instead, use Discount each unit
        by position with 0% and 50%: the same cart costs $65.
      </p>
      <p>
        In a price campaign, keep Maximum discounted quantity per product at 1.
        With another number, positions count cart lines, and two units of one
        product on their own get no reward.
      </p>
      <p>
        “Half price on the second unit” can also mean every second unit. With
        Discount each unit by position, the percentages and the “After the last
        item” setting decide which offer you get:
      </p>
      <div className="article-table" role="table" aria-label="Cart totals for units of the same $18 item">
        <div role="row" className="article-table-head">
          <span role="columnheader">Offer on an $18 item</span>
          <span role="columnheader">Percentages, then after the last item</span>
          <span role="columnheader">Total for 2, 3 and 4 units</span>
        </div>
        <div role="row">
          <span role="cell">Only the second unit is half price</span>
          <span role="cell">0%, 50%, then no more discounts</span>
          <span role="cell">$27, $45, $63</span>
        </div>
        <div role="row">
          <span role="cell">Every unit after the first is half price</span>
          <span role="cell">0%, 50%, then keep the last rate</span>
          <span role="cell">$27, $36, $45</span>
        </div>
        <div role="row">
          <span role="cell">Every second unit is half price</span>
          <span role="cell">0%, 50%, then repeat from the start</span>
          <span role="cell">$27, $45, $54</span>
        </div>
      </div>
      <p>
        A plain quantity break of 25% off each unit also costs $27 for two, but
        the totals match only there: three units cost $40.50 and four cost $54.
        Write the expected total for two, three and four units before you
        choose.
      </p>

      <h2>Check the margin</h2>
      <p>
        Half off the second item is 25% off the pair when both items cost the
        same. When the second item is cheaper, the discount is a smaller share
        of the order. Refunds follow the average price of a line: if a shopper
        buys two units for $27 and returns one, Shopify suggests $13.50. Model the least profitable eligible cart, not the
        headline example, and decide whether the offer may combine with other
        product, order or shipping discounts.
      </p>

      <h2>Test before launch</h2>
      <div className="checklist-card">
        <h3>Second-item test path</h3>
        <ul className="check-list">
          <li>One eligible item: no reward</li>
          <li>Two different eligible items: the reward lands on the item you chose</li>
          <li>Two units of the same variant on one line</li>
          <li>Three items: the second and third each get their own reward</li>
          <li>More items than tiers: the extra items stay at full price, or get the discount you set for after the last item</li>
          <li>An ineligible item in the cart does not take a position</li>
          <li>Remove an item: the reward moves or disappears as expected</li>
          <li>Product page, cart, mobile layout and checkout show the same result</li>
          <li>Another automatic discount or code in the same cart</li>
        </ul>
      </div>

      <div className="article-cta">
        <div>
          <p className="eyebrow">Related product</p>
          <h2>MultiTier Discounts</h2>
          <p>
            Position rules, quantity breaks, Buy X Get Y, gifts and cart-value
            rewards in one Shopify app, applied at checkout with Shopify
            Functions.
          </p>
        </div>
        <TrackedLink
          className="button button-primary"
          href={multiTier.installUrl!}
          eventName="install_intent"
          eventData={{
            product: "multitier-discounts",
            placement: "resource_second_item_cta",
            destination: "shopify_app_store",
          }}
        >
          Install from Shopify
        </TrackedLink>
      </div>
    </ArticleLayout>
  );
}
