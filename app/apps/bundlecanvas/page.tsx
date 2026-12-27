import { ProductPage } from "../../components/ProductPage";
import { products } from "../../content/site";
import { pageMetadata } from "../../lib/metadata";

const product = products.bundlecanvas;

export const metadata = pageMetadata(
  "BundleCanvas for Shopify — coming soon",
  "Preview BundleCanvas, a coming-soon Shopify app for fixed sets and build-a-box bundles, with each product listed at checkout and stock taken from every item.",
  "/apps/bundlecanvas",
);

export default function BundleCanvasPage() {
  return <ProductPage product={product} />;
}
