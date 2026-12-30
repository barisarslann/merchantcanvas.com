export const siteConfig = {
  name: "MerchantCanvas",
  legalName: "MerchantCanvas",
  description:
    "MerchantCanvas publishes MultiTier Discounts for Shopify promotion workflows and is preparing BundleCanvas.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://merchantcanvas.com",
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@merchantcanvas.com",
  navigation: [
    { label: "Apps", href: "/apps" },
    { label: "Resources", href: "/resources" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  socialProfiles: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/merchantcanvas/" },
    { label: "YouTube", href: "https://www.youtube.com/@MerchantCanvas" },
    { label: "Reddit", href: "https://www.reddit.com/user/MerchantCanvas/" },
  ],
} as const;

export const mtdEducation = {
  guideUrl: "https://merchantcanvas.com/docs/multitier-discounts",
  tutorialCount: 13,
  tutorials: [
    { title: "Create your first offer", anchor: "tutorial-01", duration: "3:36" },
    { title: "Set quantity breaks", anchor: "tutorial-02", duration: "3:39" },
    { title: "Require a complete product set", anchor: "tutorial-08", duration: "1:50" },
  ],
} as const;

export type Plan = {
  name: string;
  price: string;
  cadence: string;
  annualPrice?: string;
  trial?: string;
  eligibility: string;
  presentation: "card" | "conditional";
  bestFor: string;
  limit: string;
  features: string[];
  recommended?: boolean;
};

export type Product = {
  slug: "multitier-discounts" | "bundlecanvas";
  name: string;
  listingName?: string;
  shortName: string;
  category: string;
  accent: "coral" | "blue";
  eyebrow: string;
  headline: string;
  definition: string;
  summary: string;
  availabilityStatus: "live" | "coming-soon";
  installUrl?: string;
  primaryAction: string;
  primaryHref: string;
  availability: string;
  for: string[];
  usefulWhen: string[];
  notFor: string[];
  workflow: { step: string; title: string; copy: string }[];
  workflowLabels: [string, string, string, string];
  capabilities: { title: string; copy: string; link?: { label: string; href: string } }[];
  plans: Plan[];
  pricingNote: string;
  policies?: { label: string; href: string }[];
  faq: { question: string; answer: string }[];
  resource?: {
    title: string;
    href: string;
    linkLabel: string;
    description: string;
  };
  screenshots?: {
    src: string;
    webpSrcSet?: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }[];
  review?: {
    quote: string;
    rating: number;
    date: string;
    dateIso: string;
    merchant: string;
    merchantUrl: string;
    location: string;
    usage: string;
    sourceUrl: string;
    total: number;
    totalSummary: string;
    checked: string;
    checkedIso: string;
  };
};

export const products: Record<Product["slug"], Product> = {
  "multitier-discounts": {
    slug: "multitier-discounts",
    name: "MultiTier Discounts",
    listingName: "MultiTier: Tiered Discounts",
    shortName: "MultiTier",
    category: "Promotions",
    accent: "coral",
    eyebrow: "Shopify tiered promotions",
    headline:
      "Shopify discounts for quantity breaks, product sets and gifts.",
    definition:
      "MultiTier Discounts is a Shopify embedded app for tiered, quantity-break, cart-value, Buy X Get Y, and gift promotions with Shopify Functions-based checkout logic.",
    summary:
      "Give the second and third eligible items different discounts, reward a complete set, or unlock a gift at a spending threshold. Choose who qualifies and test the result in Shopify checkout. The Free plan includes every standard campaign type, with one active campaign at a time and no order or revenue limit.",
    availabilityStatus: "live",
    installUrl: "https://apps.shopify.com/multitier-discounts",
    primaryAction: "Install from Shopify",
    primaryHref: "https://apps.shopify.com/multitier-discounts",
    availability:
      "Live on the Shopify App Store as MultiTier: Tiered Discounts. Free, Starter, and Pro are generally available; Plus is available only to eligible Shopify Plus stores.",
    for: [
      "Shopify merchants planning repeatable quantity or cart-value promotions",
      "Teams that need more targeting control than a basic quantity-break table",
      "Agencies evaluating promotion tooling for client storefronts",
    ],
    usefulWhen: [
      "You want shoppers to understand what they unlock before checkout",
      "A campaign needs product, collection, variant, tag, price, quantity, or cart-total targeting",
      "You need schedules, usage limits, combination rules, or campaign-level reporting",
    ],
    notFor: [
      "You only need a one-off Shopify discount code",
      "You want a general loyalty, subscriptions, or email marketing suite",
      "You cannot test theme widgets and the qualifying cart before publishing",
    ],
    workflow: [
      {
        step: "01",
        title: "Choose the offer",
        copy:
          "Start with a tiered discount, Buy X Get Y, cart-value reward, or supported gift flow.",
      },
      {
        step: "02",
        title: "Define qualification",
        copy:
          "Set the products, variants, collections, tags, quantities, prices, or cart thresholds that make the offer eligible.",
      },
      {
        step: "03",
        title: "Set the guardrails",
        copy:
          "Configure tiers, dates, limits, customer or country targeting, and discount combination rules.",
      },
      {
        step: "04",
        title: "Guide and apply",
        copy:
          "Use storefront widgets to explain progress, then let Shopify Functions apply qualifying checkout logic.",
      },
    ],
    workflowLabels: ["Offer", "Target", "Guardrails", "Checkout"],
    capabilities: [
      {
        title: "Discount the second and third items differently",
        copy:
          "Configure separate price-position rewards, such as 30% off the second eligible item and 40% off the third. Choose the sorting rule; this is different from applying one quantity-break rate to a qualifying cart line.",
        link: {
          label: "See example carts and setup",
          href: "/resources/shopify-second-item-discount",
        },
      },
      {
        title: "Make eligibility legible to shoppers",
        copy:
          "Product, quantity, cart-progress, cross-sell, and collection widgets help shoppers see what is missing or already unlocked.",
      },
      {
        title: "Keep campaigns operationally controlled",
        copy:
          "Scheduling, usage limits, full-set requirements, combination rules, targeting, and high-discount confirmation reduce avoidable mistakes.",
      },
      {
        title: "Review use after orders arrive",
        copy:
          "Campaign analytics track processed-order usage, affected orders, and discount totals without pretending to guarantee an uplift.",
      },
    ],
    plans: [
      {
        name: "Free",
        price: "$0",
        cadence: "forever",
        eligibility: "Available to Shopify stores",
        presentation: "card",
        bestFor: "Running one promotion with the complete campaign toolset",
        limit: "1 active campaign",
        features: [
          "Tiers, quantity breaks, and Buy X Get Y",
          "Gift offers, cart-value and shipping rewards",
          "Variant, tag, customer and country targeting",
          "Code discounts, schedules, and analytics",
          "No order or revenue limits",
        ],
      },
      {
        name: "Starter",
        price: "$5.99",
        cadence: "per month",
        annualPrice: "$59.90 per year",
        trial: "14-day free trial",
        eligibility: "Available to Shopify stores",
        presentation: "card",
        bestFor: "Stores running several promotions at once",
        limit: "10 active campaigns",
        recommended: true,
        features: [
          "Everything in Free",
          "Run several campaigns side by side",
        ],
      },
      {
        name: "Pro",
        price: "$12.99",
        cadence: "per month",
        annualPrice: "$129.90 per year",
        trial: "14-day free trial",
        eligibility: "Available to Shopify stores",
        presentation: "card",
        bestFor: "Teams managing a larger promotion program",
        limit: "Unlimited active campaigns",
        features: [
          "Everything in Starter",
          "No app-side cap on active campaigns",
        ],
      },
      {
        name: "Plus",
        price: "$24.99",
        cadence: "per month",
        annualPrice: "$249.90 per year",
        trial: "14-day free trial",
        eligibility: "Eligible Shopify Plus stores only",
        presentation: "conditional",
        bestFor:
          "Shopify Plus teams using the checkout mystery-gift presentation",
        limit: "Unlimited active campaigns",
        features: [
          "Everything in Pro",
          "Checkout mystery-gift presentation",
          "Shopify-managed billing",
        ],
      },
    ],
    pricingNote:
      "Every plan includes the standard campaign types; plans differ by the number of active campaigns, and the checkout mystery-gift presentation is Plus-only. Unlimited means no app-side cap; Shopify's own discount limits still apply. The public Shopify App Store listing shows Free, Starter, Pro, and Plus; we checked these plans against it on 28 December 2026. Plus is available only to eligible Shopify Plus stores and is presented separately here from the three standard plans.",
    policies: [
      { label: "Privacy policy", href: "/apps/multitier-discounts/privacy-policy" },
      { label: "Terms of service", href: "/apps/multitier-discounts/terms-of-service" },
      { label: "Support", href: "/contact?product=multitier-discounts&intent=support" },
    ],
    faq: [
      {
        question: "What does the Free plan include?",
        answer:
          "The Free plan costs $0 and has no end date. You get one active campaign at a time with every standard campaign type: tiered and quantity-break discounts, Buy X Get Y, cart-value and shipping rewards, and gift offers. Targeting by customer tag and country, schedules, automatic or code discounts, and analytics are included too. The app sets no order or revenue limit. Starter allows 10 active campaigns, and Pro has no app-side cap. The checkout mystery-gift presentation needs the Plus plan and Shopify Plus.",
      },
      {
        question: "Are quantity breaks the same as second-item discounts?",
        answer:
          "No. A quantity break gives every counted unit the same rate, for example 10% off from 3 units. A new campaign counts all chosen products together; Each product on its own counts only units of the same product and variant. A price-position rule gives the second and third item their own discounts. Sorting and the discounted quantity per product affect that result, so test repeated units and split lines before launch.",
      },
      {
        question: "Is there a setup guide with video tutorials?",
        answer:
          "Yes. The English merchant guide includes written steps, real demo screenshots, and 13 optional video tutorials: https://merchantcanvas.com/docs/multitier-discounts. Follow the first-offer guide, then test your own theme, eligible cart, and checkout. Demo examples do not guarantee a result for every store.",
      },
      {
        question: "Does MultiTier Discounts replace Shopify discounts?",
        answer:
          "No. It creates and manages supported campaign logic through Shopify discount infrastructure, including Shopify Functions-based checkout logic. Shopify remains the commerce and checkout platform.",
      },
      {
        question: "Can a campaign target exact variants?",
        answer:
          "Yes, on every plan. Selecting a product includes its variants, while exact variant selection is useful when specific sizes, colours, or SKUs should qualify differently.",
      },
      {
        question: "Can shoppers see progress before checkout?",
        answer:
          "Supported product and cart widgets can show locked, in-progress, and eligible states. Theme placement and cart behaviour should be tested on the live theme before a broad campaign is published.",
      },
      {
        question: "Do analytics prove a campaign increased revenue?",
        answer:
          "No. The app reports processed-order campaign usage, affected orders, and discount totals. Causal lift requires a separate measurement design.",
      },
      {
        question: "Is there a public install link?",
        answer:
          "Yes. It is listed on the Shopify App Store as MultiTier: Tiered Discounts at https://apps.shopify.com/multitier-discounts. Shopify handles installation and plan confirmation.",
      },
      {
        question: "Who can choose the Plus plan?",
        answer:
          "The Plus plan is available only to stores Shopify verifies as Shopify Plus. It costs $24.99 per month or $249.90 per year, includes a 14-day free trial, and is presented separately from the three standard plans.",
      },
    ],
    resource: {
      title: "Shopify quantity breaks: a practical planning guide",
      href: "/resources/shopify-quantity-breaks-guide",
      linkLabel: "Plan Shopify quantity breaks",
      description:
        "Choose a tier structure, protect margin, decide when Shopify Functions are useful, and test the full storefront path.",
    },
    screenshots: [
      {
        src: "/images/multitier-campaign-rules.jpg",
        webpSrcSet: "/images/multitier-campaign-rules-480.webp 480w, /images/multitier-campaign-rules-800.webp 800w, /images/multitier-campaign-rules-1130.webp 1130w",
        alt:
          "MultiTier Discounts Offer step in the illustrated merchant guide",
        caption:
          "The merchant guide's Offer screen: start the campaign, then configure Conditions, Rewards, and Review & launch. Synthetic demo data.",
        width: 1919,
        height: 1248,
      },
      {
        src: "/images/multitier-analytics.jpg",
        webpSrcSet: "/images/multitier-analytics-480.webp 480w, /images/multitier-analytics-800.webp 800w, /images/multitier-analytics-1130.webp 1130w",
        alt:
          "MultiTier Discounts analytics dashboard showing campaign usage metrics",
        caption:
          "The merchant guide's Analytics screen uses synthetic demo campaigns. No processed orders are shown; this is not a merchant revenue claim.",
        width: 1919,
        height: 1248,
      },
    ],
    review: {
      quote:
        "Very easy navigation and campaign creation. Very useful for both smaller and bigger gifting campaigns.",
      rating: 5,
      date: "20 November 2026",
      dateIso: "2026-11-20",
      merchant: "Fugazzi Fragrances",
      merchantUrl: "https://fugazzifragrances.com/",
      location: "Netherlands",
      usage: "8 months using the app",
      sourceUrl: "https://apps.shopify.com/multitier-discounts/reviews",
      total: 3,
      totalSummary: "all rated 5 out of 5",
      checked: "28 December 2026",
      checkedIso: "2026-12-28",
    },
  },
  // Claims below are limited to what was tried on a development store. Limits were
  // compared with BundleCanvas docs/help at ee42a2f on 27 December 2026.
  bundlecanvas: {
    slug: "bundlecanvas",
    name: "BundleCanvas",
    shortName: "BundleCanvas",
    category: "Boxes and bundles",
    accent: "blue",
    eyebrow: "Shopify box and bundle builder",
    headline: "Let shoppers build their own box on Shopify.",
    definition:
      "BundleCanvas is a Shopify app for selling fixed sets and boxes that shoppers fill themselves, with each product in the box listed at checkout and on the order.",
    summary:
      "Make a fixed set, a box where the shopper picks a set number of items from your groups, or a capacity box where bigger items take more room. Stock comes off the products inside, and Box Watch warns you when stock stops a box from being filled.",
    availabilityStatus: "coming-soon",
    primaryAction: "Request a launch update",
    primaryHref: "/contact?product=bundlecanvas&intent=launch-update",
    availability:
      "Coming soon. BundleCanvas is being tested on Shopify development stores. It is not on the Shopify App Store yet and cannot be installed.",
    for: [
      "Shopify merchants selling gift boxes, tea or coffee boxes, and starter kits",
      "Stores that want shoppers to choose what goes in a box at a price the store sets",
      "Agencies preparing box and kit offers for client stores",
    ],
    usefulWhen: [
      "Shoppers should pick, for example, 6 teas out of 20 and buy them as one box",
      "Items differ in size, so a box should hold only so much",
      "Your team packs orders from a list of each product in the box with its SKU",
    ],
    notFor: [
      "You sell through Point of Sale, a headless storefront or the Buy Button",
      "You need subscription boxes; a box can't be bought with a subscription",
      "You need to install today; BundleCanvas is not on the Shopify App Store yet",
    ],
    workflow: [
      {
        step: "01",
        title: "Choose the box",
        copy: "A fixed set, a box with a set number of items, or a capacity box.",
      },
      {
        step: "02",
        title: "Add the products",
        copy:
          "Make groups, choose the products and how many to pick from each, and set the box price.",
      },
      {
        step: "03",
        title: "Add it to your theme",
        copy:
          "Add the BundleCanvas block to the product page in the theme editor, with no theme code to edit.",
      },
      {
        step: "04",
        title: "Sell and pack",
        copy:
          "Checkout opens the box into its products. The order lists each one with its SKU, and stock comes off each product.",
      },
    ],
    workflowLabels: ["Box", "Products", "Theme block", "Order"],
    capabilities: [
      {
        title: "Three kinds of box",
        copy:
          "Sell a fixed set, a box where shoppers pick a set number of items from your groups, or a capacity box where bigger items use more room.",
      },
      {
        title: "Orders your team can pack",
        copy:
          "Checkout and the order list every product in the box with its own SKU, and stock comes off those products rather than the box product.",
      },
      {
        title: "Know before a box sells out",
        copy:
          "Box Watch warns you when stock stops a box from being filled, and you can choose to show the box as sold out.",
      },
      {
        title: "Easy to leave",
        copy:
          "One button in Settings gives your products back and stops every box. You can also download a file with your box settings.",
      },
    ],
    plans: [],
    pricingNote:
      "Pricing: to be announced. Plans and prices will be published here and on the Shopify App Store listing before launch.",
    faq: [
      {
        question: "Can I install BundleCanvas now?",
        answer:
          "No. BundleCanvas is coming soon. It is not on the Shopify App Store yet, so there is no install link. Request a launch update to hear when it is available.",
      },
      {
        question: "Which sales channels does it work in?",
        answer:
          "The Online Store only. Point of Sale, headless storefronts and the Buy Button are not supported.",
      },
      {
        question: "What are the limits?",
        answer:
          "A cart holds up to 34 product lines from boxes, and one box can split into up to 34 lines at checkout. A capacity box offers up to 100 variants in up to 8 groups, with up to 16 picks. A box that is too large can't go live, and the app tells you why.",
      },
      {
        question: "Can shoppers buy a box with a subscription?",
        answer:
          "No. Subscriptions are not supported: a box can't be bought with a subscription.",
      },
      {
        question: "What happens to my products if I stop using it?",
        answer:
          "In Settings, one button gives your products back so they sell on their own again, and stops every box. Products BundleCanvas created are set to draft. You can download a file with your box settings first.",
      },
    ],
  },
};

export const productList = Object.values(products);

export const resources = [
  {
    slug: "shopify-quantity-breaks-guide",
    category: "Promotion operations",
    title: "Shopify quantity breaks: a practical planning guide",
    description:
      "How to structure buy-more-save-more tiers, protect margin, choose checkout logic, and test the full shopper path.",
    question:
      "How should a Shopify merchant plan quantity breaks that are understandable to shoppers and safe to operate?",
    readingTime: "9 min read",
    reviewed: "30 December 2026",
    href: "/resources/shopify-quantity-breaks-guide",
    linkLabel: "Read the quantity-break planning guide",
    accent: "coral",
  },
  {
    slug: "shopify-second-item-discount",
    category: "Promotion operations",
    title: "How to discount the 2nd and 3rd item on Shopify",
    description:
      "Example carts for 30% off the second item and 50% off the third, when Shopify's own Buy X Get Y discount is enough, and setup steps.",
    question:
      "How can a Shopify merchant give the second and third items in a cart different discounts?",
    readingTime: "7 min read",
    reviewed: "28 December 2026",
    href: "/resources/shopify-second-item-discount",
    linkLabel: "Read the 2nd and 3rd item discount guide",
    accent: "coral",
  },
  {
    slug: "shopify-tiered-discounts",
    category: "Promotion operations",
    title: "How to create tiered discounts in Shopify",
    description:
      "Choose what the tiers count, build them with Shopify's own discounts or an app, and test every tier boundary before launch.",
    question:
      "How can a Shopify merchant give a bigger discount as the cart grows, for example 10% off two units and 15% off three?",
    readingTime: "6 min read",
    reviewed: "30 December 2026",
    href: "/resources/shopify-tiered-discounts",
    linkLabel: "Read the tiered discounts guide",
    accent: "coral",
  },
  {
    slug: "shopify-free-gift-with-purchase",
    category: "Promotion operations",
    title: "How to give a free gift with purchase in Shopify",
    description:
      "Use Shopify's own Buy X Get Y discount for a free gift, see why the gift isn't added for the shopper, and test the cart before launch.",
    question:
      "How can a Shopify merchant give a free product when an order reaches an amount, for example a free notebook over $50?",
    readingTime: "6 min read",
    reviewed: "28 December 2026",
    href: "/resources/shopify-free-gift-with-purchase",
    linkLabel: "Read the free gift with purchase guide",
    accent: "coral",
  },
  {
    slug: "shopify-buy-x-get-y",
    category: "Promotion operations",
    title: "How to set up Buy X Get Y in Shopify",
    description:
      "Set up buy one get one free and other Buy X Get Y offers with Shopify's own discount, decide uses per order, and test the cart before launch.",
    question:
      "How can a Shopify merchant run a buy one get one free offer, or give one product free with another?",
    readingTime: "6 min read",
    reviewed: "28 December 2026",
    href: "/resources/shopify-buy-x-get-y",
    linkLabel: "Read the Buy X Get Y guide",
    accent: "coral",
  },
  {
    slug: "shopify-spend-more-save-more",
    category: "Promotion operations",
    title: "Spend more, save more: cart value tiers in Shopify",
    description:
      "Build spend tiers with Shopify's own order discounts, stop them from stacking, see what counts toward the minimum, and test every threshold.",
    question:
      "How can a Shopify merchant give $10 off at $75 and $25 off at $150 without both discounts applying at once?",
    readingTime: "6 min read",
    reviewed: "30 December 2026",
    href: "/resources/shopify-spend-more-save-more",
    linkLabel: "Read the spend more, save more guide",
    accent: "coral",
  },
  {
    slug: "shopify-mix-and-match-discount",
    category: "Promotion operations",
    title: "Mix and match discounts in Shopify",
    description:
      "Let different products count toward one quantity tier with Shopify's own discounts or an app, keep tiers from stacking, and test mixed carts.",
    question:
      "How can a Shopify merchant give 10% off any 3 items from a collection and 15% off any 5?",
    readingTime: "6 min read",
    reviewed: "30 December 2026",
    href: "/resources/shopify-mix-and-match-discount",
    linkLabel: "Read the mix and match guide",
    accent: "coral",
  },
  {
    slug: "shopify-scripts-replacement",
    category: "Promotion operations",
    title: "How to replace Shopify Scripts discounts",
    description:
      "See what Shopify's own discounts cover after Scripts, rebuild tiered and gift Scripts in one app, and check that each discount still applies.",
    question:
      "How can a Shopify Plus store rebuild the tiered discounts and gifts its Scripts used to give?",
    readingTime: "8 min read",
    reviewed: "30 December 2026",
    href: "/resources/shopify-scripts-replacement",
    linkLabel: "Read the Scripts replacement guide",
    accent: "coral",
  },
  {
    slug: "shopify-script-tags-deprecation",
    category: "Promotion operations",
    title: "Shopify script tags stop on March 1, 2027",
    description:
      "Find the discount, gift and upsell widgets that still load through script tags, what to turn on in the theme editor, and how to test your offers before March 1, 2027.",
    question:
      "Which Shopify storefront widgets stop showing when script tags end on March 1, 2027, and what should a store turn on?",
    readingTime: "6 min read",
    reviewed: "24 December 2026",
    href: "/resources/shopify-script-tags-deprecation",
    linkLabel: "Read the script tags guide",
    accent: "coral",
  },
  {
    slug: "shopify-automatic-discount-limit",
    category: "Promotion operations",
    title: "How to stay under Shopify’s 25 automatic discount limit",
    description:
      "See what takes one of Shopify's 25 automatic discount slots, why tiers for each product fill the list, and five ways to make room.",
    question:
      "What counts toward Shopify's limit of 25 automatic discounts, and how can a store stay under it?",
    readingTime: "6 min read",
    reviewed: "30 December 2026",
    href: "/resources/shopify-automatic-discount-limit",
    linkLabel: "Read the automatic discount limit guide",
    accent: "coral",
  },
  {
    slug: "free-shopify-discount-apps",
    category: "App comparison",
    title: "Free Shopify discount apps with no order limit",
    description:
      "Ten free plans side by side: which limit orders or revenue, which limit offers or products, and which one fits, from public listings checked on 27 December 2026.",
    question:
      "Which Shopify discount apps have a free plan without an order or revenue limit, and what do they limit instead?",
    readingTime: "6 min read",
    reviewed: "27 December 2026",
    href: "/resources/free-shopify-discount-apps",
    linkLabel: "Read the free apps comparison",
    accent: "coral",
  },
  {
    slug: "multitier-discounts-vs-kite",
    category: "App comparison",
    title: "Kite vs MultiTier Discounts",
    description:
      "Free plans, order limits, Shopify Plus, customer tags, checkout gifts and analytics side by side, from public listings checked on 24 December 2026.",
    question:
      "How do Kite and MultiTier Discounts compare on price, order limits and targeting for Shopify discounts?",
    readingTime: "5 min read",
    reviewed: "28 December 2026",
    href: "/resources/multitier-discounts-vs-kite",
    linkLabel: "Read the Kite comparison",
    accent: "coral",
  },
  {
    slug: "multitier-discounts-vs-discounty",
    category: "App comparison",
    title: "Discounty vs MultiTier Discounts",
    description:
      "Free plans, tiers, gifts, variant limits, POS, customer targeting and price editing side by side, from public listings checked on 24 December 2026.",
    question:
      "How do Discounty and MultiTier Discounts compare on tiers, gifts, variant limits and price editing?",
    readingTime: "5 min read",
    reviewed: "28 December 2026",
    href: "/resources/multitier-discounts-vs-discounty",
    linkLabel: "Read the Discounty comparison",
    accent: "coral",
  },
  {
    slug: "shopify-b2b-quote-approval-workflow",
    category: "B2B operations",
    title: "A practical Shopify B2B quote approval workflow",
    description:
      "A clear operating model for quote intake, review, approval, revision, buyer response, and draft-order conversion.",
    question:
      "What should a structured quote approval workflow look like for a Shopify B2B team?",
    readingTime: "10 min read",
    reviewed: "27 December 2026",
    href: "/resources/shopify-b2b-quote-approval-workflow",
    linkLabel: "Read the B2B quote workflow guide",
    accent: "blue",
  },
] as const;

// Turkish guide (D-045). Listed on /resources only, not on the English homepage.
export const turkishResources = [
  {
    slug: "shopify-indirim-nasil-yapilir",
    category: "Kampanya rehberi · Türkçe",
    title: "Shopify’da indirim nasıl yapılır?",
    description:
      "İndirim kodu, sepette indirim, 2 al 1 öde ve kademeli indirim: hangisi Shopify’ın kendi indirimiyle kurulur, hangisi için uygulama gerekir.",
    question:
      "Shopify’da indirim kodu ve sepette indirim nasıl kurulur, ne zaman uygulama gerekir?",
    readingTime: "6 dk okuma",
    reviewed: "30 Aralık 2026",
    href: "/tr/shopify-indirim-nasil-yapilir",
    linkLabel: "Türkçe rehberi oku",
    accent: "coral",
  },
] as const;
