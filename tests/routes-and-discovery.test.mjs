import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(path) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("route-test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders every required public route with metadata", async () => {
  const routes = [
    "/apps",
    "/apps/multitier-discounts",
    "/apps/multitier-discounts/privacy-policy",
    "/apps/multitier-discounts/terms-of-service",
    "/apps/bundlecanvas",
    "/apps/bundlecanvas/privacy-policy",
    "/apps/bundlecanvas/terms-of-service",
    "/docs",
    "/docs/multitier-discounts",
    "/docs/bundlecanvas",
    "/docs/bundlecanvas/getting-started",
    "/docs/bundlecanvas/box-types",
    "/docs/bundlecanvas/add-to-your-theme",
    "/docs/bundlecanvas/box-links",
    "/docs/bundlecanvas/gift-note",
    "/docs/bundlecanvas/orders-and-stock",
    "/docs/bundlecanvas/box-watch",
    "/docs/bundlecanvas/shopify-flow",
    "/docs/bundlecanvas/limits",
    "/docs/bundlecanvas/leaving-bundlecanvas",
    "/resources",
    "/resources/shopify-quantity-breaks-guide",
    "/resources/shopify-quantity-breaks-video",
    "/resources/shopify-second-item-discount",
    "/resources/shopify-tiered-discounts",
    "/resources/shopify-free-gift-with-purchase",
    "/resources/shopify-buy-x-get-y",
    "/resources/shopify-spend-more-save-more",
    "/resources/shopify-mix-and-match-discount",
    "/resources/shopify-scripts-replacement",
    "/resources/multitier-discounts-vs-kite",
    "/resources/multitier-discounts-vs-discounty",
    "/resources/shopify-script-tags-deprecation",
    "/resources/shopify-automatic-discount-limit",
    "/resources/free-shopify-discount-apps",
    "/resources/shopify-b2b-quote-approval-workflow",
    "/tr/shopify-indirim-nasil-yapilir",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];

  for (const route of routes) {
    const response = await render(route);
    assert.equal(response.status, 200, route);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    const html = await response.text();
    assert.match(html, /<title>.+MerchantCanvas<\/title>/i, route);
    assert.match(html, /rel="canonical"/i, route);
  }
});

test("ships crawler, AI summary, sitemap, evidence, and Pages assets", async () => {
  const requiredAssets = [
    "public/images/multitier-campaign-rules.jpg",
    "public/images/multitier-analytics.jpg",
    "public/robots.txt",
    "public/sitemap.xml",
    "public/llms.txt",
    "public/_headers",
    "public/_redirects",
  ];

  await Promise.all(
    requiredAssets.map((path) => access(new URL(`../${path}`, import.meta.url))),
  );

  const [robots, llms, sitemap] = await Promise.all([
    readFile(new URL("../public/robots.txt", import.meta.url), "utf8"),
    readFile(new URL("../public/llms.txt", import.meta.url), "utf8"),
    readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8"),
  ]);

  assert.match(robots, /OAI-SearchBot/);
  assert.match(robots, /GPTBot/);
  assert.match(robots, /ChatGPT-User/);
  assert.match(robots, /PerplexityBot/);
  assert.match(robots, /ClaudeBot/);
  assert.match(robots, /Google-Extended[\s\S]*Disallow: \//);
  assert.match(llms, /MultiTier Discounts/);
  assert.match(llms, /BundleCanvas/);
  assert.doesNotMatch(`${llms}${sitemap}`, /b2b-quote-approvals|B2B Quote Approvals/);
  assert.match(llms, /apps\.shopify\.com\/multitier-discounts/);
  assert.match(llms, /\$24\.99\/month/);
  assert.match(sitemap, /shopify-quantity-breaks-guide/);
  assert.match(sitemap, /shopify-second-item-discount/);
  assert.match(sitemap, /shopify-tiered-discounts/);
  assert.match(sitemap, /shopify-free-gift-with-purchase/);
  assert.match(sitemap, /shopify-buy-x-get-y/);
  assert.match(sitemap, /shopify-spend-more-save-more/);
  assert.match(sitemap, /shopify-mix-and-match-discount/);
  assert.match(sitemap, /shopify-scripts-replacement/);
  assert.match(sitemap, /multitier-discounts-vs-kite/);
  assert.match(sitemap, /multitier-discounts-vs-discounty/);
  assert.match(sitemap, /shopify-script-tags-deprecation/);
  assert.match(sitemap, /shopify-automatic-discount-limit/);
  assert.match(sitemap, /free-shopify-discount-apps/);
  assert.match(sitemap, /shopify-b2b-quote-approval-workflow/);
  assert.match(sitemap, /\/tr\/shopify-indirim-nasil-yapilir/);
  assert.match(sitemap, /https:\/\/merchantcanvas\.com\/docs\/multitier-discounts/);
});

test("ships accessible form defaults and product answer markup", async () => {
  const [contactResponse, productResponse] = await Promise.all([
    render("/contact"),
    render("/apps/multitier-discounts"),
  ]);
  const [contactHtml, productHtml] = await Promise.all([
    contactResponse.text(),
    productResponse.text(),
  ]);

  assert.match(contactHtml, /Required fields are marked below\./);
  assert.match(
    contactHtml,
    /<option[^>]*selected[^>]*>General question<\/option>/,
  );
  assert.match(productHtml, /"@type":"FAQPage"/);
  assert.match(
    productHtml,
    /https:\/\/apps\.shopify\.com\/multitier-discounts/,
  );
  assert.match(productHtml, /Eligible Shopify Plus stores only/);
  assert.doesNotMatch(
    productHtml,
    /official public install URL is still awaiting owner confirmation/i,
  );
  assert.match(productHtml, /Spend \$50, get an \$8 gift/);
  assert.match(productHtml, /<dt>Shopper pays<\/dt><dd>\$52<\/dd>/);
  assert.match(productHtml, /src="\/images\/multitier-campaign-rules\.jpg"/);
  assert.doesNotMatch(productHtml, /\/_vinext\/image/);
});

test("MTD install calls to action and BundleCanvas coming-soon status stay truthful", async () => {
  const installUrl = "https://apps.shopify.com/multitier-discounts";
  const installRoutes = [
    "/",
    "/apps",
    "/apps/multitier-discounts",
    "/resources/shopify-quantity-breaks-guide",
    "/resources/shopify-second-item-discount",
    "/resources/shopify-tiered-discounts",
    "/resources/shopify-free-gift-with-purchase",
    "/resources/shopify-buy-x-get-y",
    "/resources/shopify-spend-more-save-more",
    "/resources/shopify-mix-and-match-discount",
    "/resources/shopify-scripts-replacement",
    "/resources/multitier-discounts-vs-kite",
    "/resources/multitier-discounts-vs-discounty",
    "/resources/shopify-script-tags-deprecation",
    "/resources/shopify-automatic-discount-limit",
    "/resources/free-shopify-discount-apps",
  ];

  for (const route of installRoutes) {
    const response = await render(route);
    const html = await response.text();
    const installAnchors = [
      ...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi),
    ].filter((match) => /Install from Shopify/i.test(match[2]));

    assert.ok(installAnchors.length > 0, `${route} install CTA`);
    for (const anchor of installAnchors) {
      assert.equal(anchor[1], installUrl, `${route} install destination`);
    }
  }

  const turkishHtml = await (await render("/tr/shopify-indirim-nasil-yapilir")).text();
  const turkishInstall = [
    ...turkishHtml.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi),
  ].filter((match) => /Shopify’dan yükle/i.test(match[2]));
  assert.equal(turkishInstall.length, 1, "Turkish guide install CTA");
  assert.equal(turkishInstall[0][1], `${installUrl}?locale=tr`, "Turkish guide install destination");
  assert.match(turkishHtml, /aria-label="Ana menü"/);
  assert.match(turkishHtml, /İçeriğe geç/);
  assert.match(turkishHtml, /Çerez tercihleri/);
  assert.doesNotMatch(turkishHtml, />(?:Skip to content|Cookie preferences|Install MTD|All apps)</);

  const bcHtml = await (await render("/apps/bundlecanvas")).text();
  assert.match(bcHtml, /Coming soon/i);
  assert.match(bcHtml, /Request a launch update/i);
  assert.match(bcHtml, /Pricing: to be announced/);
  assert.doesNotMatch(bcHtml, /Install from Shopify/i, "BundleCanvas has no install CTA");
  assert.doesNotMatch(bcHtml, /apps\.shopify\.com\/bundlecanvas/i);
  assert.doesNotMatch(bcHtml, /"downloadUrl":|"offers":/i);
  assert.doesNotMatch(
    bcHtml.replace(/<script\b[\s\S]*?<\/script>/gi, ""),
    /\$\d/,
    "BundleCanvas page shows no price",
  );
});

test("the withdrawn B2B app is gone from every page and its old address redirects", async () => {
  const redirects = await readFile(new URL("../public/_redirects", import.meta.url), "utf8");
  assert.match(redirects, /^\/apps\/b2b-quote-approvals \/apps 302$/m);
  for (const route of ["/", "/apps", "/about", "/contact", "/terms", "/resources", "/resources/shopify-b2b-quote-approval-workflow"]) {
    const html = await (await render(route)).text();
    assert.doesNotMatch(html, /apps\/b2b-quote-approvals|B2B Quote Approvals/, route);
  }
});

test("privacy and terms are final texts and the app page links its own policies", async () => {
  for (const [route, date] of [["/privacy", "27 December 2026"], ["/terms", "30 December 2026"]]) {
    const html = await (await render(route)).text();
    assert.doesNotMatch(html, /draft|before launch|legal review|owner must/i, route);
    assert.ok(html.includes(`Last updated: ${date}`), route);
  }
  const mtdHtml = await (await render("/apps/multitier-discounts")).text();
  const packages = mtdHtml.slice(mtdHtml.indexOf('id="packages"'));
  assert.match(packages, /href="\/apps\/multitier-discounts\/privacy-policy"/);
  assert.match(packages, /href="\/apps\/multitier-discounts\/terms-of-service"/);
});

test("MTD page quotes one App Store review and dates the review count without rating markup", async () => {
  const mtdHtml = await (await render("/apps/multitier-discounts")).text();
  assert.match(mtdHtml, /Shopify App Store review/);
  assert.match(mtdHtml, /Pealicious needed a discount setup MultiTier did not support yet\./);
  assert.match(mtdHtml, /We tested it thoroughly in our store, including complex discount scenarios … everything worked beautifully\./);
  assert.match(mtdHtml, /Pealicious, China/);
  assert.match(mtdHtml, /Rated 5 out of 5/);
  assert.match(mtdHtml, /<time dateTime="2026-11-18">18 November 2026<\/time>/i);
  assert.match(mtdHtml, /href="https:\/\/apps\.shopify\.com\/multitier-discounts\/reviews"/);
  assert.match(mtdHtml, /3 reviews on the Shopify App Store, all rated 5 out of 5\. Checked on (?:<!-- -->)?<time dateTime="2026-12-28">28 December 2026<\/time>/i);
  assert.doesNotMatch(mtdHtml, /"aggregateRating"|"reviewRating"/);

  const bcHtml = await (await render("/apps/bundlecanvas")).text();
  assert.doesNotMatch(bcHtml, /Shopify App Store review/);
});
