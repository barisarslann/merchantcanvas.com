import { ProductPage } from "../../components/ProductPage";
import { products } from "../../content/site";
import { pageMetadata } from "../../lib/metadata";

const product = products["multitier-discounts"];

export const metadata = pageMetadata(
  "MultiTier: Tiered Discounts for Shopify",
  "Quantity breaks, spend tiers, Buy X Get Y and gifts for Shopify. The Free plan has every standard campaign type, one active campaign and no order limit.",
  "/apps/multitier-discounts",
);

export default function MultiTierDiscountsPage() {
  return <ProductPage product={product} />;
}
