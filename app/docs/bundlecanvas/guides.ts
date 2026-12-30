import help from "../../content/bundlecanvas-help.json";

// The pages come from the BundleCanvas repository (scripts/import-bundlecanvas-help.mjs).
// Only their grouping and search descriptions are written here.
export const guidePath = "/docs/bundlecanvas";

type Guide = { slug: string; metaTitle: string; summary: string; description: string };

export const guideGroups: { title: string; guides: Guide[] }[] = [
  {
    title: "Set up your first box",
    guides: [
      {
        slug: "getting-started",
        metaTitle: "Get started with BundleCanvas",
        summary: "Create a box, put it on sale and check it in your store.",
        description: "Create your first BundleCanvas box in Shopify: choose the kind of box, add products, show it in your theme, put it on sale and test it.",
      },
      {
        slug: "box-types",
        metaTitle: "BundleCanvas box types",
        summary: "Fixed sets, boxes with a set number of items, and capacity boxes.",
        description: "How fixed sets, boxes with a set number of items and capacity boxes work in BundleCanvas, with starter boxes and products that are always included.",
      },
      {
        slug: "add-to-your-theme",
        metaTitle: "Add a BundleCanvas box to your theme",
        summary: "Place the box on the product page and match it to your theme.",
        description: "Add the BundleCanvas block to a product page in Shopify's theme editor, hide the theme's own buy buttons where needed, and match your theme.",
      },
    ],
  },
  {
    title: "Sell and pack",
    guides: [
      {
        slug: "box-links",
        metaTitle: "Links to a ready-made BundleCanvas box",
        summary: "Send shoppers to a box with products already chosen.",
        description: "Copy a link that opens a BundleCanvas box with products already chosen, for an email or an ad, and let shoppers share the box they made.",
      },
      {
        slug: "gift-note",
        metaTitle: "Gift notes in BundleCanvas",
        summary: "Let shoppers write a note, and print it on a card.",
        description: "Let shoppers add a gift note to each BundleCanvas box, find the note on the Shopify order, and print it on a card or a tag to pack with the box.",
      },
      {
        slug: "orders-and-stock",
        metaTitle: "BundleCanvas orders, stock and reports",
        summary: "What a box looks like on an order, in your stock and in reports.",
        description: "What you see after a customer buys a BundleCanvas box: order lines and SKUs, how the price is shared, refunds, packing slips, stock and Analytics.",
      },
    ],
  },
  {
    title: "Keep boxes selling",
    guides: [
      {
        slug: "box-watch",
        metaTitle: "Box Watch: stock warnings for boxes",
        summary: "Warnings when a product runs low, and what shoppers see then.",
        description: "Box Watch checks your live BundleCanvas boxes, warns you when stock stops one, and can show the box as sold out or hide it until stock is back.",
      },
      {
        slug: "shopify-flow",
        metaTitle: "Use BundleCanvas with Shopify Flow",
        summary: "Start your own workflows when a box has a stock problem.",
        description: "Start a Shopify Flow workflow when a BundleCanvas box can't be completed or is running low: the two triggers, their fields and when they are sent.",
      },
    ],
  },
  {
    title: "Before you decide",
    guides: [
      {
        slug: "limits",
        metaTitle: "BundleCanvas limits and known issues",
        summary: "Sales channels, size limits, markets and known issues.",
        description: "Where BundleCanvas works and where it doesn't: sales channels, size limits, markets and languages, Shopify's Buy again button and known issues.",
      },
      {
        slug: "leaving-bundlecanvas",
        metaTitle: "Leaving BundleCanvas",
        summary: "Give your products back, keep your settings, and uninstall.",
        description: "Stop using BundleCanvas without losing your products: give them back with one button, download your box settings, uninstall, and come back later.",
      },
    ],
  },
];

export const guides = guideGroups.flatMap((group) => group.guides).map((guide) => {
  const page = help.pages.find(({ slug }) => slug === guide.slug);
  if (!page) throw new Error(`No imported page for ${guide.slug}`);
  return { ...guide, title: page.title, toc: page.toc, html: page.html };
});

if (guides.length !== help.pages.length) throw new Error("An imported BundleCanvas page has no place in the guide");
