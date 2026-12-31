import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import sharp from "sharp";

const SITE_URL = "https://merchantcanvas.com";
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const QUANTITY_VIDEO_ROUTE = "/resources/shopify-quantity-breaks-video";
const DOCS_GUIDE_ROUTE = "/docs/multitier-discounts";
const SECOND_ITEM_ROUTE = "/resources/shopify-second-item-discount";
const TR_GUIDE_ROUTE = "/tr/shopify-indirim-nasil-yapilir";
const TIERED_ROUTE = "/resources/shopify-tiered-discounts";
const FREE_GIFT_ROUTE = "/resources/shopify-free-gift-with-purchase";
const BXGY_ROUTE = "/resources/shopify-buy-x-get-y";
const SPEND_ROUTE = "/resources/shopify-spend-more-save-more";
const MIX_MATCH_ROUTE = "/resources/shopify-mix-and-match-discount";
const SCRIPTS_ROUTE = "/resources/shopify-scripts-replacement";
const VS_KITE_ROUTE = "/resources/multitier-discounts-vs-kite";
const VS_DISCOUNTY_ROUTE = "/resources/multitier-discounts-vs-discounty";
const SCRIPT_TAGS_ROUTE = "/resources/shopify-script-tags-deprecation";
const LIMIT_ROUTE = "/resources/shopify-automatic-discount-limit";
const FREE_APPS_ROUTE = "/resources/free-shopify-discount-apps";
// Guides whose image is a real demo-store screenshot rather than an illustration.
const REAL_SCREENSHOT_ROUTES = new Set([FREE_GIFT_ROUTE, BXGY_ROUTE, SPEND_ROUTE, MIX_MATCH_ROUTE, SCRIPTS_ROUTE, VS_KITE_ROUTE, VS_DISCOUNTY_ROUTE, SCRIPT_TAGS_ROUTE, FREE_APPS_ROUTE]);
const BC_GUIDE_ROUTES = [
  "",
  "/getting-started",
  "/box-types",
  "/add-to-your-theme",
  "/box-links",
  "/gift-note",
  "/orders-and-stock",
  "/box-watch",
  "/shopify-flow",
  "/limits",
  "/leaving-bundlecanvas",
].map((page) => `/docs/bundlecanvas${page}`);

const PUBLIC_ROUTES = [
  "/",
  "/apps",
  "/apps/multitier-discounts",
  "/apps/multitier-discounts/privacy-policy",
  "/apps/multitier-discounts/terms-of-service",
  "/apps/bundlecanvas",
  "/apps/bundlecanvas/privacy-policy",
  "/apps/bundlecanvas/terms-of-service",
  "/docs",
  DOCS_GUIDE_ROUTE,
  ...BC_GUIDE_ROUTES,
  "/resources",
  "/resources/shopify-quantity-breaks-guide",
  QUANTITY_VIDEO_ROUTE,
  SECOND_ITEM_ROUTE,
  TIERED_ROUTE,
  FREE_GIFT_ROUTE,
  BXGY_ROUTE,
  SPEND_ROUTE,
  MIX_MATCH_ROUTE,
  SCRIPTS_ROUTE,
  VS_KITE_ROUTE,
  VS_DISCOUNTY_ROUTE,
  SCRIPT_TAGS_ROUTE,
  LIMIT_ROUTE,
  FREE_APPS_ROUTE,
  "/resources/shopify-b2b-quote-approval-workflow",
  TR_GUIDE_ROUTE,
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

const PRODUCT_EXPECTATIONS = {
  "/apps/multitier-discounts": {
    prices: ["0", "5.99", "12.99", "24.99"],
    plans: ["Free", "Starter", "Pro", "Plus"],
    availability: [
      "https://schema.org/InStock",
      "https://schema.org/InStock",
      "https://schema.org/InStock",
      "https://schema.org/LimitedAvailability",
    ],
    eligibility: [
      "Available to Shopify stores",
      "Available to Shopify stores",
      "Available to Shopify stores",
      "Eligible Shopify Plus stores only",
    ],
    offerUrl: "https://apps.shopify.com/multitier-discounts",
    downloadUrl: "https://apps.shopify.com/multitier-discounts",
    faqCount: 9,
  },
};

const ARTICLE_ROUTES = [
  "/resources/shopify-quantity-breaks-guide",
  SECOND_ITEM_ROUTE,
  TIERED_ROUTE,
  FREE_GIFT_ROUTE,
  BXGY_ROUTE,
  SPEND_ROUTE,
  MIX_MATCH_ROUTE,
  SCRIPTS_ROUTE,
  VS_KITE_ROUTE,
  VS_DISCOUNTY_ROUTE,
  SCRIPT_TAGS_ROUTE,
  LIMIT_ROUTE,
  FREE_APPS_ROUTE,
  "/resources/shopify-b2b-quote-approval-workflow",
  TR_GUIDE_ROUTE,
];

const PUBLISHED_BY_ROUTE = {
  "/resources/shopify-quantity-breaks-guide": "2026-07-27",
  [SECOND_ITEM_ROUTE]: "2026-11-19",
  [TIERED_ROUTE]: "2026-11-28",
  [FREE_GIFT_ROUTE]: "2026-12-21",
  [BXGY_ROUTE]: "2026-12-21",
  [SPEND_ROUTE]: "2026-12-21",
  [MIX_MATCH_ROUTE]: "2026-12-22",
  [SCRIPTS_ROUTE]: "2026-12-24",
  [VS_KITE_ROUTE]: "2026-12-24",
  [VS_DISCOUNTY_ROUTE]: "2026-12-24",
  [SCRIPT_TAGS_ROUTE]: "2026-12-24",
  [LIMIT_ROUTE]: "2026-12-24",
  [FREE_APPS_ROUTE]: "2026-12-27",
  "/resources/shopify-b2b-quote-approval-workflow": "2026-07-27",
  [TR_GUIDE_ROUTE]: "2026-11-20",
};

const LAST_MODIFIED_BY_ROUTE = {
  "/": "2026-12-27",
  "/apps": "2026-12-27",
  "/apps/multitier-discounts": "2026-12-30",
  "/apps/multitier-discounts/privacy-policy": "2026-12-31",
  "/apps/multitier-discounts/terms-of-service": "2026-11-15",
  "/apps/bundlecanvas": "2026-12-30",
  "/apps/bundlecanvas/privacy-policy": "2026-12-30",
  "/apps/bundlecanvas/terms-of-service": "2026-12-30",
  "/docs": "2026-12-30",
  ...Object.fromEntries(BC_GUIDE_ROUTES.map((route) => [route, "2026-12-30"])),
  [DOCS_GUIDE_ROUTE]: "2026-12-30",
  "/resources": "2026-12-28",
  "/resources/shopify-quantity-breaks-guide": "2026-12-30",
  [QUANTITY_VIDEO_ROUTE]: "2026-12-30",
  [SECOND_ITEM_ROUTE]: "2026-12-30",
  [TIERED_ROUTE]: "2026-12-30",
  [FREE_GIFT_ROUTE]: "2026-12-28",
  [BXGY_ROUTE]: "2026-12-28",
  [SPEND_ROUTE]: "2026-12-30",
  [MIX_MATCH_ROUTE]: "2026-12-30",
  [SCRIPTS_ROUTE]: "2026-12-30",
  [VS_KITE_ROUTE]: "2026-12-28",
  [VS_DISCOUNTY_ROUTE]: "2026-12-28",
  [SCRIPT_TAGS_ROUTE]: "2026-12-24",
  [LIMIT_ROUTE]: "2026-12-30",
  "/resources/shopify-b2b-quote-approval-workflow": "2026-12-27",
  [FREE_APPS_ROUTE]: "2026-12-27",
  [TR_GUIDE_ROUTE]: "2026-12-30",
  "/about": "2026-12-27",
  "/contact": "2026-12-27",
  "/privacy": "2026-12-27",
  "/terms": "2026-12-30",
};

async function loadWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("seo-test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker;
}

async function render(worker, path) {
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

function matchingTags(html, tagName, attributeName, attributeValue) {
  return [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, "gi"))]
    .map((match) => match[0])
    .filter(
      (tag) =>
        attribute(tag, attributeName)?.toLowerCase() ===
        attributeValue.toLowerCase(),
    );
}

function attribute(tag, name) {
  return tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, "i"))?.[1];
}

function titleValues(html) {
  return [...html.matchAll(/<title>([\s\S]*?)<\/title>/gi)].map((match) =>
    match[1].trim(),
  );
}

function canonicalValues(html) {
  return matchingTags(html, "link", "rel", "canonical").map((tag) =>
    attribute(tag, "href"),
  );
}

function descriptionValues(html) {
  return matchingTags(html, "meta", "name", "description").map((tag) =>
    attribute(tag, "content"),
  );
}

function imageTags(html) {
  return [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
}

function headingOutline(html) {
  return [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(
    (match) => ({
      level: Number(match[1]),
      text: visibleText(match[2]),
    }),
  );
}

function visibleText(value) {
  return value
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function visiblePageText(html) {
  return visibleText(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " "),
  );
}

function jsonLd(html) {
  return [
    ...html.matchAll(
      /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ].map((match) => JSON.parse(match[1]));
}

function graphNodes(documents) {
  return documents.flatMap((document) => {
    if (Array.isArray(document)) return document;
    if (Array.isArray(document["@graph"])) return document["@graph"];
    return [document];
  });
}

function nodeByType(nodes, type) {
  return nodes.find((node) => node["@type"] === type);
}

function nodeById(nodes, id) {
  return nodes.find((node) => node["@id"] === id);
}

function expectedCanonical(route) {
  return route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
}

async function jpegDimensions(publicPath) {
  const image = await readFile(
    new URL(`../public${publicPath}`, import.meta.url),
  );

  assert.equal(image[0], 0xff, `${publicPath} JPEG start`);
  assert.equal(image[1], 0xd8, `${publicPath} JPEG marker`);

  const startOfFrameMarkers = new Set([
    0xc0,
    0xc1,
    0xc2,
    0xc3,
    0xc5,
    0xc6,
    0xc7,
    0xc9,
    0xca,
    0xcb,
    0xcd,
    0xce,
    0xcf,
  ]);
  let offset = 2;

  while (offset + 8 < image.length) {
    while (offset < image.length && image[offset] !== 0xff) offset += 1;
    while (offset < image.length && image[offset] === 0xff) offset += 1;

    const marker = image[offset];
    offset += 1;
    if (marker === 0xd8 || marker === 0xd9) continue;

    const segmentLength = image.readUInt16BE(offset);
    if (startOfFrameMarkers.has(marker)) {
      return {
        height: image.readUInt16BE(offset + 3),
        width: image.readUInt16BE(offset + 5),
      };
    }
    offset += segmentLength;
  }

  assert.fail(`${publicPath} has no JPEG start-of-frame marker`);
}

function collectKeys(value, output = []) {
  if (!value || typeof value !== "object") return output;
  if (Array.isArray(value)) {
    for (const item of value) collectKeys(item, output);
    return output;
  }
  for (const [key, item] of Object.entries(value)) {
    output.push(key);
    collectKeys(item, output);
  }
  return output;
}

test("public routes expose a unique, indexable metadata contract", async () => {
  const worker = await loadWorker();
  const records = [];

  for (const route of PUBLIC_ROUTES) {
    const response = await render(worker, route);
    assert.equal(response.status, 200, route);
    assert.match(
      response.headers.get("content-type") ?? "",
      /^text\/html\b/i,
      route,
    );

    const html = await response.text();
    const titles = titleValues(html);
    const descriptions = descriptionValues(html);
    const canonicals = canonicalValues(html);
    const outline = headingOutline(html);

    assert.equal(titles.length, 1, `${route} title`);
    assert.ok(titles[0], `${route} title content`);
    assert.ok(
      titles[0].length <= 65,
      `${route} title is ${titles[0].length} characters`,
    );
    assert.equal(descriptions.length, 1, `${route} description`);
    assert.ok(descriptions[0], `${route} description content`);
    assert.ok(
      descriptions[0].length >= 100 && descriptions[0].length <= 160,
      `${route} description is ${descriptions[0].length} characters`,
    );
    assert.deepEqual(canonicals, [expectedCanonical(route)], route);
    assert.equal(
      outline.filter((heading) => heading.level === 1).length,
      1,
      `${route} H1`,
    );
    assert.match(html, /<main\b/i, `${route} main content`);
    assert.match(html, /<html[^>]*\blang="en"/i, `${route} language`);

    for (let index = 1; index < outline.length; index += 1) {
      assert.ok(
        outline[index].level <= outline[index - 1].level + 1,
        `${route} skips from H${outline[index - 1].level} ` +
          `"${outline[index - 1].text}" to H${outline[index].level} ` +
          `"${outline[index].text}"`,
      );
    }

    assert.equal(
      matchingTags(html, "meta", "property", "og:title").length,
      1,
      `${route} og:title`,
    );
    assert.equal(
      matchingTags(html, "meta", "property", "og:description").length,
      1,
      `${route} og:description`,
    );
    assert.equal(
      matchingTags(html, "meta", "property", "og:url").length,
      1,
      `${route} og:url`,
    );
    assert.equal(
      matchingTags(html, "meta", "name", "twitter:card").length,
      1,
      `${route} twitter:card`,
    );
    assert.doesNotMatch(
      matchingTags(html, "meta", "name", "robots")
        .map((tag) => attribute(tag, "content"))
        .join(","),
      /\bnoindex\b/i,
      route,
    );

    assert.doesNotThrow(() => jsonLd(html), `${route} JSON-LD`);

    for (const image of imageTags(html)) {
      assert.ok(
        (attribute(image, "alt") ?? "").trim(),
        `${route} image has descriptive alt text: ${image}`,
      );
      assert.ok(
        Number(attribute(image, "width")) > 0,
        `${route} image has numeric width: ${image}`,
      );
      assert.ok(
        Number(attribute(image, "height")) > 0,
        `${route} image has numeric height: ${image}`,
      );
    }

    assert.doesNotMatch(
      visiblePageText(html),
      /Contact email forwarding must be confirmed|MultiTier Discounts availability|before public launch/i,
      `${route} stale pre-launch copy`,
    );
    records.push({
      route,
      title: titles[0],
      description: descriptions[0],
      canonical: canonicals[0],
    });
  }

  for (const field of ["title", "description", "canonical"]) {
    assert.equal(
      new Set(records.map((record) => record[field])).size,
      records.length,
      `duplicate ${field}`,
    );
  }
});

test("unknown routes return a useful noindex 404 without a canonical", async () => {
  const worker = await loadWorker();
  const response = await render(worker, "/definitely-not-a-real-route");
  assert.equal(response.status, 404);

  const html = await response.text();
  assert.equal(titleValues(html).length, 1);
  assert.match(titleValues(html)[0], /MerchantCanvas/i);
  assert.deepEqual(canonicalValues(html), []);
  assert.match(
    matchingTags(html, "meta", "name", "robots")
      .map((tag) => attribute(tag, "content"))
      .join(","),
    /\bnoindex\b/i,
  );
  assert.match(html, /That page is not in the current portfolio\./);
  assert.match(html, /href="\/apps"/);
  assert.match(html, /href="\/"/);
});

test("sitemap, robots, canonicals, and internal links agree", async () => {
  const worker = await loadWorker();
  const [robots, sitemap, llms] = await Promise.all([
    readFile(new URL("../public/robots.txt", import.meta.url), "utf8"),
    readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8"),
    readFile(new URL("../public/llms.txt", import.meta.url), "utf8"),
  ]);
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => match[1],
  );
  const sitemapRecords = [
    ...sitemap.matchAll(
      /<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>\s*<\/url>/g,
    ),
  ].map((match) => ({ loc: match[1], lastmod: match[2] }));

  assert.deepEqual(
    sitemapUrls,
    PUBLIC_ROUTES.map(expectedCanonical),
  );
  assert.equal(sitemapRecords.length, PUBLIC_ROUTES.length);
  for (const [index, route] of PUBLIC_ROUTES.entries()) {
    const record = sitemapRecords[index];
    assert.deepEqual(record, {
      loc: expectedCanonical(route),
      lastmod: LAST_MODIFIED_BY_ROUTE[route],
    });
    assert.match(record.lastmod, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(
      new Date(`${record.lastmod}T00:00:00.000Z`) <= new Date(),
      `${route} lastmod is not in the future`,
    );
  }
  assert.match(robots, /^Sitemap: https:\/\/merchantcanvas\.com\/sitemap\.xml$/m);
  assert.match(
    robots,
    /^Content-Signal: search=yes, ai-input=yes, ai-train=no, use=reference$/m,
  );
  assert.match(
    robots,
    /User-agent: \*\r?\nContent-Signal: search=yes, ai-input=yes, ai-train=no, use=reference\r?\nAllow: \//,
  );
  assert.match(robots, /^User-agent: OAI-SearchBot$/m);
  assert.match(robots, /^User-agent: ChatGPT-User$/m);
  assert.match(robots, /^User-agent: PerplexityBot$/m);
  assert.match(robots, /^User-agent: ClaudeBot$/m);
  assert.match(robots, /^User-agent: GPTBot$/m);
  for (const agent of ["GPTBot", "CCBot", "Bytespider", "Google-Extended"]) {
    assert.match(
      robots,
      new RegExp(`User-agent: ${agent}\\s+Disallow: /`),
    );
  }

  const inbound = new Map(PUBLIC_ROUTES.map((route) => [route, new Set()]));

  for (const route of PUBLIC_ROUTES) {
    const response = await render(worker, route);
    const html = await response.text();
    for (const match of html.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)) {
      const href = match[1];
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      const target = href.split(/[?#]/)[0] || "/";
      if (/^\/docs\/multitier-discounts\/(?:media|tutorials)\/[a-z0-9./-]+\.(?:jpg|png|md|vtt)$/i.test(target)) {
        assert.ok(!target.split("/").includes(".."), `${route} safe asset path`);
        await access(new URL(`../public${target}`, import.meta.url));
        continue;
      }
      assert.ok(
        inbound.has(target),
        `${route} links to non-public route ${href}`,
      );
      inbound.get(target).add(route);
    }
  }

  for (const [route, sources] of inbound) {
    assert.ok(
      [...sources].some((source) => source !== route),
      `${route} has no inbound link from another public route`,
    );
  }

  for (const route of [
    "/apps/multitier-discounts",
    "/apps/bundlecanvas",
    "/resources/shopify-quantity-breaks-guide",
    SECOND_ITEM_ROUTE,
    TIERED_ROUTE,
    FREE_GIFT_ROUTE,
    BXGY_ROUTE,
    SPEND_ROUTE,
    MIX_MATCH_ROUTE,
    SCRIPTS_ROUTE,
    VS_KITE_ROUTE,
    VS_DISCOUNTY_ROUTE,
    SCRIPT_TAGS_ROUTE,
    LIMIT_ROUTE,
    FREE_APPS_ROUTE,
    "/resources/shopify-b2b-quote-approval-workflow",
    TR_GUIDE_ROUTE,
  ]) {
    assert.match(llms, new RegExp(expectedCanonical(route)));
  }
});

test("content screenshots use their physical JPEG dimensions", async () => {
  const worker = await loadWorker();
  const response = await render(worker, "/apps/multitier-discounts");
  const html = await response.text();

  for (const publicPath of [
    "/images/multitier-campaign-rules.jpg",
    "/images/multitier-analytics.jpg",
  ]) {
    const images = imageTags(html).filter(
      (image) => attribute(image, "src") === publicPath,
    );
    assert.equal(images.length, 1, `${publicPath} rendered once`);

    const dimensions = await jpegDimensions(publicPath);
    assert.equal(
      Number(attribute(images[0], "width")),
      dimensions.width,
      `${publicPath} width`,
    );
    assert.equal(
      Number(attribute(images[0], "height")),
      dimensions.height,
      `${publicPath} height`,
    );
  }
});

test("contact copy reflects the live MultiTier Discounts product", async () => {
  const worker = await loadWorker();
  const response = await render(worker, "/contact");
  const html = await response.text();

  assert.match(
    visiblePageText(html),
    /MultiTier Discounts fit, pricing, or implementation/,
  );
  assert.match(
    visiblePageText(html),
    /This static form opens your email app; it does not send data to a MerchantCanvas server\./,
  );
});

test("product JSON-LD matches visible pricing, eligibility, and availability", async () => {
  const worker = await loadWorker();

  for (const [route, expectation] of Object.entries(PRODUCT_EXPECTATIONS)) {
    const response = await render(worker, route);
    const html = await response.text();
    const nodes = graphNodes(jsonLd(html));
    const productUrl = expectedCanonical(route);
    const webPage = nodeById(nodes, `${productUrl}#webpage`);
    const application = nodeById(nodes, `${productUrl}#softwareapplication`);
    const faq = nodeById(nodes, `${productUrl}#faq`);
    const breadcrumb = nodeById(nodes, `${productUrl}#breadcrumb`);
    const availabilityNote = visibleText(
      html.match(
        /<p\b[^>]*class=["'][^"']*\bavailability-note\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/i,
      )?.[1] ?? "",
    );

    assert.equal(nodeById(nodes, ORGANIZATION_ID)?.["@type"], "Organization");
    assert.equal(nodeById(nodes, WEBSITE_ID)?.["@type"], "WebSite");
    assert.equal(webPage?.["@type"], "WebPage");
    assert.deepEqual(webPage?.isPartOf, { "@id": WEBSITE_ID });
    assert.deepEqual(webPage?.mainEntity, {
      "@id": `${productUrl}#softwareapplication`,
    });
    assert.equal(application?.["@type"], "SoftwareApplication");
    assert.deepEqual(application?.provider, { "@id": ORGANIZATION_ID });
    assert.deepEqual(application?.mainEntityOfPage, {
      "@id": `${productUrl}#webpage`,
    });
    assert.equal(application?.downloadUrl, expectation.downloadUrl);

    assert.deepEqual(
      application?.offers.map((offer) => offer.price),
      expectation.prices,
    );
    assert.deepEqual(
      application?.offers.map((offer) =>
        offer.name.replace(`${application.name} `, ""),
      ),
      expectation.plans,
    );
    for (const [index, offer] of (application?.offers ?? []).entries()) {
      assert.ok(offer["@id"]?.startsWith(`${productUrl}#offer-`));
      assert.equal(offer.url, expectation.offerUrl);
      assert.equal(offer.priceCurrency, "USD");
      assert.equal(offer.availability, expectation.availability[index]);
      assert.ok(availabilityNote, `${route} visible availability`);
      assert.match(
        offer.description,
        new RegExp(`${escapeRegExp(availabilityNote)}$`),
      );
      assert.deepEqual(offer.offeredBy, { "@id": ORGANIZATION_ID });
      assert.match(
        offer.description,
        new RegExp(escapeRegExp(expectation.eligibility[index])),
      );
      assert.match(
        visiblePageText(html),
        new RegExp(escapeRegExp(expectation.eligibility[index])),
      );
      assert.match(html, new RegExp(`>\\$?${offer.price}(?:<|\\s)`));
    }

    assert.equal(faq?.["@type"], "FAQPage");
    assert.equal(faq?.mainEntity.length, expectation.faqCount);
    for (const question of faq?.mainEntity ?? []) {
      assert.match(
        visiblePageText(html),
        new RegExp(escapeRegExp(question.name)),
      );
      assert.match(
        visiblePageText(html),
        new RegExp(escapeRegExp(question.acceptedAnswer.text)),
      );
    }

    assert.equal(breadcrumb?.["@type"], "BreadcrumbList");
    assert.deepEqual(
      breadcrumb?.itemListElement.map((item) => item.position),
      [1, 2],
    );
    const visibleBreadcrumb = visibleText(
      html.match(
        /<div\b[^>]*class=["'][^"']*\bbreadcrumbs\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i,
      )?.[1] ?? "",
    );
    for (const item of breadcrumb?.itemListElement ?? []) {
      assert.match(visibleBreadcrumb, new RegExp(escapeRegExp(item.name)));
    }

    const forbiddenKeys = new Set([
      "aggregateRating",
      "review",
      "installUrl",
    ]);
    for (const key of collectKeys(jsonLd(html))) {
      assert.ok(!forbiddenKeys.has(key), `${route} contains ${key}`);
    }
  }
});

test("article JSON-LD uses real dates and stable publisher relationships", async () => {
  const worker = await loadWorker();

  for (const route of ARTICLE_ROUTES) {
    const response = await render(worker, route);
    const html = await response.text();
    const nodes = graphNodes(jsonLd(html));
    const articleUrl = expectedCanonical(route);
    const webPage = nodeById(nodes, `${articleUrl}#webpage`);
    const article = nodeById(nodes, `${articleUrl}#article`);
    const author = nodeById(nodes, `${SITE_URL}/about#product-team`);
    const breadcrumb = nodeByType(nodes, "BreadcrumbList");

    assert.equal(breadcrumb?.["@id"], `${articleUrl}#breadcrumb`);
    const visibleBreadcrumb = visibleText(
      html.match(
        /<div\b[^>]*class=["'][^"']*\bbreadcrumbs\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i,
      )?.[1] ?? "",
    );
    for (const item of breadcrumb?.itemListElement ?? []) {
      assert.match(visibleBreadcrumb, new RegExp(escapeRegExp(item.name)));
    }
    assert.equal(webPage?.["@type"], "WebPage");
    assert.deepEqual(webPage?.mainEntity, { "@id": `${articleUrl}#article` });
    assert.equal(article?.["@type"], "Article");
    const published = PUBLISHED_BY_ROUTE[route];
    assert.equal(article?.datePublished, `${published}T00:00:00+03:00`);
    assert.equal(article?.dateModified, `${LAST_MODIFIED_BY_ROUTE[route]}T00:00:00+03:00`);
    assert.ok(new Date(article.datePublished) <= new Date(article.dateModified));
    const turkish = route === TR_GUIDE_ROUTE;
    assert.match(html, new RegExp(`${turkish ? "Yayın" : "Published"} <time datetime="${published}"`, "i"));
    assert.ok(article.image.url.startsWith(`${SITE_URL}/images/`));
    assert.equal(article.image["@type"], "ImageObject");
    assert.equal(article.image.width, 1200);
    assert.equal(article.image.height, 900);
    const imagePath = article.image.url.slice(SITE_URL.length);
    const sourceImage = imageTags(html).find(tag => attribute(tag, "src") === imagePath);
    assert.ok(sourceImage, `${route}: structured image is visible`);
    assert.match(
      visiblePageText(html),
      turkish
        ? /Örnek çizim.*ekran görüntüsü.*değil/
        : REAL_SCREENSHOT_ROUTES.has(route)
          ? /Real .*in the MultiTier Discounts demo store, not a customer result/
          : /Illustrative.*not.*(?:app|product) screenshot/,
    );
    const imageInfo = await sharp(await readFile(new URL(`../public${imagePath}`, import.meta.url))).metadata();
    assert.equal(imageInfo.width, article.image.width);
    assert.equal(imageInfo.height, article.image.height);
    assert.ok(imageInfo.size < 150000);
    assert.deepEqual(article?.mainEntityOfPage, {
      "@id": `${articleUrl}#webpage`,
    });
    assert.deepEqual(article?.publisher, { "@id": ORGANIZATION_ID });
    assert.deepEqual(article?.author, {
      "@id": `${SITE_URL}/about#product-team`,
    });
    assert.equal(author?.name, "MerchantCanvas product team");
    assert.deepEqual(author?.parentOrganization, {
      "@id": ORGANIZATION_ID,
    });
    assert.match(html, turkish ? /MerchantCanvas ürün ekibi hazırladı/ : /Prepared by the MerchantCanvas product team/);
    assert.equal(article?.inLanguage, turkish ? "tr" : "en");
    assert.equal(webPage?.inLanguage, turkish ? "tr" : "en");
    if (turkish) assert.match(html, /<main[^>]*\blang="tr"/i, `${route} Turkish content language`);
    else assert.doesNotMatch(html, /<main[^>]*\blang=/i, `${route} keeps the document language`);
  }
});

test("editorial dates preserve day precision without resetting first publication", async () => {
  const schemaSource = await readFile(new URL("../app/lib/schema-dates.ts", import.meta.url), "utf8");
  assert.match(schemaSource, /day-boundary convention, not an observed publication time/);
  const ts = await import("typescript");
  const js = ts.transpile(schemaSource, { module: ts.ModuleKind.ESNext });
  const { editorialSchemaDateTime } = await import(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`);
  assert.equal(editorialSchemaDateTime("2026-07-27"), "2026-07-27T00:00:00+03:00");
  for (const bad of ["2026-02-30", "2026-13-01", "27 July 2026", "2026-7-27"]) {
    assert.throws(() => editorialSchemaDateTime(bad));
  }
});

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

test("organization profiles are verified brand identities and visible links", async () => {
  const worker = await loadWorker();
  const expectedProfiles = [
    "https://www.linkedin.com/company/merchantcanvas/",
    "https://www.youtube.com/@MerchantCanvas",
    "https://www.reddit.com/user/MerchantCanvas/",
  ];
  for (const route of ["/", "/about", "/apps/multitier-discounts"]) {
    const html = await (await render(worker, route)).text();
    const organization = nodeById(graphNodes(jsonLd(html)), ORGANIZATION_ID);
    assert.deepEqual(organization.sameAs, expectedProfiles);
    assert.equal(organization.contactPoint["@type"], "ContactPoint");
    assert.equal(organization.contactPoint.contactType, "customer support");
    assert.equal(organization.contactPoint.email, "support@merchantcanvas.com");
    assert.equal(organization.contactPoint.url, `${SITE_URL}/contact`);
    assert.match(html, /aria-label="MerchantCanvas social profiles"/);
    for (const url of expectedProfiles) {
      assert.ok(html.includes(`href="${url}"`), `${route}: ${url} visible link`);
    }
    assert.doesNotMatch(JSON.stringify(organization), /wikipedia|wikidata|crunchbase|numberOfEmployees/i);
  }
});

test("llms.txt uses linked resource lists without changing product truth", async () => {
  const llms = await readFile(new URL("../public/llms.txt", import.meta.url), "utf8");
  assert.match(llms, /^# MerchantCanvas\r?\n\r?\n> /);
  const links = [...llms.matchAll(/^- \[([^\]]+)\]\((https:\/\/[^)]+)\): (.+)$/gm)];
  assert.ok(links.length >= 10);
  const allowedUrls = new Set([
    ...PUBLIC_ROUTES.map(expectedCanonical),
    "https://apps.shopify.com/multitier-discounts",
    "https://multi-tier-discounts.barisarslan.com.tr/user-guide.html",
    "https://www.linkedin.com/company/merchantcanvas/",
    "https://www.youtube.com/@MerchantCanvas",
    "https://www.reddit.com/user/MerchantCanvas/",
  ]);
  for (const [, title, url, description] of links) {
    assert.ok(title && description);
    assert.ok(allowedUrls.has(url), `unknown resource ${url}`);
  }
  assert.match(llms, /Free: \$0 forever; 1 active campaign; every standard campaign type/);
  assert.match(llms, /Starter: \$5\.99\/month or \$59\.90\/year/);
  assert.match(llms, /Pro: \$12\.99\/month or \$129\.90\/year/);
  assert.match(llms, /Plus: \$24\.99\/month or \$249\.90\/year/);
  assert.match(llms, /Eligible Shopify Plus stores only/);
  assert.match(llms, /App Store listing shows Free, Starter, Pro, and Plus/);
  assert.doesNotMatch(llms, /App Store listing shows the three standard plans/);
  assert.match(llms, /BundleCanvas\]\([^)]*\): Coming-soon Shopify app[^\n]*No public installation URL/);
  assert.doesNotMatch(llms, /Draft (?:privacy|terms)/i);
});

test("MTD education links use the local docs route and avoid automatic video embeds", async () => {
  const worker = await loadWorker();
  const guide = `${SITE_URL}${DOCS_GUIDE_ROUTE}`;
  const productHtml = await (await render(worker, "/apps/multitier-discounts")).text();
  assert.ok(productHtml.includes(`href="${guide}#quick-start"`));
  for (const anchor of ["tutorial-01", "tutorial-02", "tutorial-08"]) {
    assert.ok(productHtml.includes(`href="${guide}#${anchor}"`));
  }
  assert.match(visiblePageText(productHtml), /13 English video tutorials/);
  assert.match(productHtml, /id="setup-guide"/);
  assert.doesNotMatch(productHtml, /<iframe|<video|youtube\.com\/embed|youtube-nocookie\.com/i);
  for (const name of ["multitier-campaign-rules", "multitier-analytics"]) {
    const metadata = await sharp(await readFile(new URL(`../public/images/${name}.jpg`, import.meta.url))).metadata();
    assert.equal(metadata.width, 1919);
    assert.equal(metadata.height, 1248);
  }
  const resourceHtml = await (await render(worker, "/resources")).text();
  assert.ok(resourceHtml.includes(`href="${guide}"`));
  const quantityHtml = await (await render(worker, "/resources/shopify-quantity-breaks-guide")).text();
  assert.ok(quantityHtml.includes(`href="${guide}#quantity-breaks"`));
  assert.ok(quantityHtml.includes(`href="${QUANTITY_VIDEO_ROUTE}"`));
  assert.doesNotMatch(quantityHtml, /<iframe|<video|youtube-nocookie\.com/i);
  assert.match(visiblePageText(quantityHtml), /\$50/);
  const bundleCanvas = await (await render(worker, "/apps/bundlecanvas")).text();
  assert.ok(!bundleCanvas.includes(guide));
});

test("quantity-break watch page exposes matching VideoObject and a first-party playback facade", async () => {
  const worker = await loadWorker();
  const html = await (await render(worker, QUANTITY_VIDEO_ROUTE)).text();
  const canonical = expectedCanonical(QUANTITY_VIDEO_ROUTE);
  const nodes = graphNodes(jsonLd(html));
  const video = nodeByType(nodes, "VideoObject");
  const webPage = nodeById(nodes, `${canonical}#webpage`);
  const posterPath = "/images/shopify-quantity-breaks-video-poster.jpg";
  const poster = imageTags(html).find(tag => attribute(tag, "src") === posterPath);

  assert.ok(video && poster);
  assert.equal(nodes.filter(node => node["@type"] === "VideoObject").length, 1);
  assert.deepEqual(webPage.mainEntity, { "@id": video["@id"] });
  assert.deepEqual(video.mainEntityOfPage, { "@id": webPage["@id"] });
  assert.equal(headingOutline(html).find(h => h.level === 1).text, video.name);
  assert.ok(visiblePageText(html).includes(video.description));
  assert.deepEqual(video.thumbnailUrl, [`${SITE_URL}${posterPath}`]);
  assert.equal(video.uploadDate, "2026-11-05T08:28:43-08:00");
  assert.equal(video.duration, "PT3M40S");
  assert.equal(video.embedUrl, "https://www.youtube-nocookie.com/embed/UZHbPTnrfGQ?playsinline=1");
  assert.equal(video.contentUrl, undefined);
  assert.match(html, /href="https:\/\/www\.youtube\.com\/watch\?v=UZHbPTnrfGQ"/);
  assert.match(html, /href="\/resources\/shopify-quantity-breaks-guide"/);
  assert.match(visiblePageText(html), /Load YouTube video/);
  assert.match(visiblePageText(html), /only when you choose to load it/);
  assert.doesNotMatch(html, /<(?:iframe|video)\b/);
  assert.doesNotMatch(html, /(?:src|href)="https?:\/\/[^"]*(?:youtube-nocookie\.com|i\.ytimg\.com)/i);
  const meta = await sharp(await readFile(new URL(`../public${posterPath}`, import.meta.url))).metadata();
  assert.equal(Number(attribute(poster, "width")), meta.width);
  assert.equal(Number(attribute(poster, "height")), meta.height);
});

test("homepage answers use real plan facts without outcome claims", async () => {
  const worker = await loadWorker();
  const html = await (await render(worker, "/")).text();
  const text = visiblePageText(html);
  const hero = html.match(/class="home-hero-copy">([\s\S]*?)<div class="hero-actions"/)?.[1];
  assert.ok(hero);
  const answer = visibleText([...hero.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)][1][1]);
  assert.ok(answer.split(/\s+/).length >= 40 && answer.split(/\s+/).length <= 90);
  assert.match(answer, /^MerchantCanvas builds Shopify apps/);
  assert.match(answer, /Free plan for 1 active campaign with every standard campaign type/);
  assert.match(answer, /BundleCanvas is coming soon/);
  assert.ok(headingOutline(html).filter(h => h.level >= 2 && /\?$/.test(h.text)).length >= 3);
  const productHtml = await (await render(worker, "/apps/multitier-discounts")).text();
  assert.match(visiblePageText(productHtml), /App Store listing shows Free, Starter, Pro, and Plus/);
  assert.doesNotMatch(visiblePageText(productHtml), /App Store listing shows Free, Starter, and Pro\./);
  const application = nodeByType(graphNodes(jsonLd(productHtml)), "SoftwareApplication");
  const starter = application.offers.find(offer => offer.name.endsWith(" Starter"));
  assert.ok(text.includes(`$${starter.price}/month`), "homepage starter price agrees with offers");
  assert.match(text, /compare the 4 plans/);
  assert.doesNotMatch(text, /guaranteed growth|trusted by thousands|\d+% (?:revenue|sales|AOV)/i);
});

test("above-fold logos are eager and below-fold raster evidence has responsive sources", async () => {
  const worker = await loadWorker();
  const home = await (await render(worker, "/")).text();
  const header = home.match(/<header\b[\s\S]*?<\/header>/)?.[0];
  const footer = home.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
  assert.equal(imageTags(header).length, 2);
  for (const image of imageTags(header)) assert.equal(attribute(image, "loading"), "eager");
  assert.equal(attribute(imageTags(footer)[0], "loading"), "lazy");
  const html = await (await render(worker, "/apps/multitier-discounts")).text();
  const pictures = [...html.matchAll(/<picture>([\s\S]*?)<\/picture>/g)];
  assert.equal(pictures.length, 2);
  for (const [, picture] of pictures) {
    const source = picture.match(/<source\b[^>]*>/)?.[0];
    assert.equal(attribute(source, "type"), "image/webp");
    assert.match(attribute(source, "sizes"), /max-width: 760px/);
    const fallback = imageTags(picture)[0];
    assert.equal(attribute(fallback, "loading"), "lazy");
    const original = await jpegDimensions(attribute(fallback, "src"));
    const candidates = attribute(source, "srcSet").split(", ");
    assert.equal(candidates.length, 3);
    for (const candidate of candidates) {
      const [path, descriptor] = candidate.split(" ");
      const width = Number(descriptor.replace(/w$/, ""));
      assert.ok([480, 800, 1130].includes(width));
      const file = await readFile(new URL(`../public${path}`, import.meta.url));
      const meta = await sharp(file).metadata();
      assert.equal(meta.format, "webp");
      assert.equal(meta.width, width);
      assert.ok(Math.abs(meta.height - width * original.height / original.width) <= 1);
      assert.ok(file.length < 50000, `${path} payload budget`);
    }
  }
});

test("Pages headers ship scoped HSTS and optional llms discovery", async () => {
  const headers = await readFile(new URL("../public/_headers", import.meta.url), "utf8");
  const commonHeaders = headers.split(/\r?\n\r?\n/)[0];
  assert.match(commonHeaders, /^\/\*\r?\n/);
  assert.match(commonHeaders, /Strict-Transport-Security: max-age=86400/);
  assert.doesNotMatch(commonHeaders, /includeSubDomains|preload/);
  assert.match(commonHeaders, /Link: <\/llms\.txt>; rel="describedby"/);
});

test("the second-item guide only names unit-position settings the MTD form offers", async () => {
  const worker = await loadWorker();
  const html = await (await render(worker, SECOND_ITEM_ROUTE)).text();
  // "After the last item" is in the form since MTD 99217bd (29 December 2026), for the first 20 items.
  for (const label of ["Which products count?", "Only products I choose", "After the last item", "Repeat from the start (first 20 items)", "Keep the last rate"]) {
    assert.ok(html.includes(label), label);
  }
  assert.match(html, /items after the 20th stay at\s+full price/);
  for (const [positions, totals] of [
    ["0%, 50%, then no more discounts", "$27, $45, $63"],
    ["0%, 50%, then keep the last rate", "$27, $36, $45"],
    ["0%, 50%, then repeat from the start", "$27, $45, $54"],
  ]) {
    assert.ok(html.includes(`<span role="cell">${positions}</span><span role="cell">${totals}</span>`), positions);
  }
});

test("the second-item guide matches how MTD counts repeated units since December 2026", async () => {
  const worker = await loadWorker();
  const html = await (await render(worker, SECOND_ITEM_ROUTE)).text();
  // Totals for 30% on item 2 and 50% on item 3, from the live discount code (MTD c33f76b).
  for (const [cart, total] of [
    ["$30 and $20", "$44"],
    ["$30, $20 and $10", "$49"],
    ["$40, $30, $20 and $10", "$81"],
    ["Three units of one $20 item", "$44"],
  ]) {
    assert.match(
      html,
      new RegExp(`<span role="cell">${cart.replaceAll("$", "\\$")}</span><span role="cell">[^<]+</span><span role="cell">${total.replace("$", "\\$")}</span>`),
      cart,
    );
  }
  // Two units on one line used to fill one position; old recipe names are gone from the form.
  assert.doesNotMatch(html, /fill one position, not two|2 for 1 at 50% off|3 for 2/);
  // An inactive campaign gives no discount, so a cart test has to follow activation.
  assert.match(html, /An inactive campaign gives no discount/);
  for (const route of [FREE_APPS_ROUTE, "/apps/multitier-discounts"]) {
    const page = await (await render(worker, route)).text();
    assert.ok(page.includes(`href="${SECOND_ITEM_ROUTE}"`), route);
  }
});

test("guides name Quantity counting as MTD's form does since 29 December 2026", async () => {
  const worker = await loadWorker();
  const pages = {};
  for (const route of [
    "/apps/multitier-discounts",
    "/resources/shopify-quantity-breaks-guide",
    DOCS_GUIDE_ROUTE,
    TIERED_ROUTE,
    MIX_MATCH_ROUTE,
    SCRIPTS_ROUTE,
    LIMIT_ROUTE,
  ]) {
    pages[route] = (await (await render(worker, route)).text()).replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
  }
  // MTD 99217bd: a new campaign starts with "All chosen products together" (NEW_QUANTITY_SCOPE).
  for (const [route, text] of Object.entries(pages)) {
    assert.match(text, /All chosen products together|all chosen products together|Each product on its own/, route);
    assert.doesNotMatch(text, /separately by default|counted once per cart line, the default/, route);
    // The setup guide may name the old options once, for campaigns saved before.
    if (route !== DOCS_GUIDE_ROUTE) {
      assert.doesNotMatch(text, /All eligible products together|Each cart line separately/, route);
    }
  }
  assert.match(pages[DOCS_GUIDE_ROUTE], /A new campaign counts all chosen products together/);
  assert.doesNotMatch(pages[DOCS_GUIDE_ROUTE], /Buy More of One Cart Line|unlimited discounted quantity per line/);
  // The recorded narration still describes the old default, so both players carry a note.
  assert.match(pages[DOCS_GUIDE_ROUTE], /Changed since this video:/);
  const video = await (await render(worker, QUANTITY_VIDEO_ROUTE)).text();
  assert.match(video, /Changed since this video:/);
  assert.doesNotMatch(video, /one-unit lines do not combine/);
  const turkish = await (await render(worker, TR_GUIDE_ROUTE)).text();
  assert.doesNotMatch(turkish, /3 adet sayılmaz/);
  assert.match(turkish, /Her ürün ayrı ayrı/);
});

test("the spend-more guide explains leaving items out, with its limits", async () => {
  const worker = await loadWorker();
  const html = await (await render(worker, SPEND_ROUTE)).text();
  assert.match(html, /id="leave-items-out"/);
  for (const label of ["Discounted items", "All products except these", "Only these products and collections", "Count excluded items toward the spending threshold"]) {
    assert.ok(html.includes(label), label);
  }
  assert.match(html, /percentage tiers only/);
  assert.match(html, /Cart Progress doesn’t show a campaign that leaves items out/);
  const tiered = await (await render(worker, TIERED_ROUTE)).text();
  assert.ok(tiered.includes(`href="${SPEND_ROUTE}#leave-items-out"`));
});

test("setup guides test a campaign after activation, not as an inactive draft", async () => {
  const worker = await loadWorker();
  for (const route of [
    BXGY_ROUTE,
    FREE_GIFT_ROUTE,
    MIX_MATCH_ROUTE,
    SPEND_ROUTE,
    SCRIPTS_ROUTE,
    VS_DISCOUNTY_ROUTE,
    VS_KITE_ROUTE,
  ]) {
    const html = await (await render(worker, route)).text();
    // An inactive campaign has no working Shopify discount, on any theme.
    assert.doesNotMatch(html, /unpublished copy of your theme/, route);
    assert.match(html, /gives no discount/, route);
    assert.match(html, /Preview/, route);
  }
});
