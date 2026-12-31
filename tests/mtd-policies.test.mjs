import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";

const BASE = "/apps/multitier-discounts";

// Captured 2026-11-15 from the actual listing's extensionless policy URLs.
// The hashes pin every section's normalized visible wording, with only the
// authorized bariis.arslan@gmail.com -> support@merchantcanvas.com replacement.
// Privacy includes the live-only optional-support-chat disclosure. Privacy
// sections 3, 4, 5, 6 and 10 were updated on 2026-12-03 (setup diagnostics,
// internal email alerts, PostHog product usage analytics); section 6 again on
// 2026-12-04 (PostHog's one-year retention and monthly cleanup); sections 3 and 5 on
// 2026-12-11 (failed-save alerts and the uninstall setup summary); sections 2, 3 and 6
// on 2026-12-21 (daily order counts); sections 6 and 9 on 2026-12-22 (encrypted database
// backups in Cloudflare R2, EU); sections 2, 3, 4 and 6 on 2026-12-27 (daily order totals
// and the duplicate order check); section 8 on 2026-12-28 (customer redact requests);
// section 3 on 2026-12-30 (campaign turn-off answers); section 5 on 2026-12-30 (Shopify
// Sidekick); sections 2 to 6 on 2026-12-31 (optional campaign email alerts);
// the rest are unchanged.
const POLICIES = [
  {
    route: `${BASE}/privacy-policy`,
    sibling: `${BASE}/terms-of-service`,
    title: "Privacy Policy",
    lastUpdated: "December 31, 2026",
    source: "https://multi-tier-discounts.barisarslan.com.tr/privacy-policy",
    sourceSha256: "65a897e9299e993aa81fff0d476f6bbabcd134f77bb8cf0b5dfce714a4ef195b",
    sections: [
      "67706688fcaaa70077a44a264d51378364d7fba5eb2cf0322b314a203fc706e6",
      "8f403a6f4393439f474566020c1200b37a819753b57b03d733c857cb10544b28",
      "c2ff19506530d90408ecbc6c9ae1fb29dbe93fae040c4589d97c53a8fd7b3b41",
      "b0a5b3c650037cebcd8b7d1f98d3b5ef505e01010eb60842f8ad0141311dcc84",
      "340f81d45ced37281bbd85f0e042302e6612f8bee3b4c8a812832dcca66535ae",
      "ea20be0f58dcd87ec76f963b999024c8653f6778b491008e01c0642fdc01ef91",
      "77e38a6f37bc76bdc47235e3b9d32df58473b4aefe6664c08a70a7147c8d3627",
      "1a147a585c7f7fbc8d095d6a2d6e961891ef302d6d73de968ba93a587de27c2d",
      "92ce3a07b106b7fd824f09594c3dcc8797bf97c39837cd7cddb2d785177ee11d",
      "473e7b02f793110a27a6fea29df21f8362413d9a5d4d9ef5ef23ecf5ccaa19f8",
      "1f1fe92b3e0a9ab7f970829d935a98486b06e00474715d33ccba5fdde9b0c09a",
      "f510b031e972123de5cabe674de6f55ebc677694850a0c92e3b8b97f84e16e42",
      "630dbbec02d4987b9bfdc4f821ccc50fe794b4b45fc9e01e9fb7c270f1633c42",
    ],
  },
  {
    route: `${BASE}/terms-of-service`,
    sibling: `${BASE}/privacy-policy`,
    title: "Terms of Service",
    lastUpdated: "March 24, 2026",
    source: "https://multi-tier-discounts.barisarslan.com.tr/terms-of-service",
    sourceSha256: "c1dd877e1bc35d94fc675e8d636aed3e7d4874889ea6fe89d221aeb5d1069952",
    sections: [
      "b08feec4b5bcd604ae9d9d88a5f91f0252796c7fbc7b03a781ddfebf19f3bbe2",
      "6424abbc577638b0d0ccd134fb63a44faff6463fcb8a1a92928b73c4990625e5",
      "db9534c463e137e45eb91d9c9332ed3d245ccc797c774c5333c17d722dcd6e3c",
      "68fc181a06dd7c979b82f5321bbb21f3d5ccdcc06ae3cc86e1e98d1abfab0f26",
      "b1017b3e8e385f690d0b4a1ecf7bfd4ed2fa2dbec940ab4a642cc8ac78cdeae8",
      "205a553192181647f2cd298c63067e11cdd17c3743d2d4b25709477affb2ea96",
      "9f50cfacbb21289d39263cd7a53cfcd23be8df70ba8c03a54e1586f9e49cc0b4",
      "aadc880c20418602c1a05cc37a8994e9d0e6d05e9ab74a64592e96731506f376",
      "14a5aa36dd42591cb517eeb21dd915748fb7bdbb95cfdd5fbddbcff1c2fe521d",
      "dd969001492ecbb62f38480f815f576d0264ad6e5ff63fdacf70e53b168cd3e2",
      "eee39630a237b443af53ac5395dddff703cd00ded4484bd3140781be3ef453ff",
      "49a3bc432ec9c27c3a55b54f7c69943f7a0ff69c52145c24116b12cbdb881765",
    ],
  },
];

function visibleText(html) {
  return html.replace(/<[^>]+>/g, " ")
    .replace(/&(?:#x27|#39|apos);/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ").trim();
}

async function render(route) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("policy-test", `${process.pid}-${Date.now()}-${route}`);
  const { default: worker } = await import(workerUrl.href);
  const response = await worker.fetch(
    new Request(`https://merchantcanvas.com${route}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 200, route);
  return response.text();
}

for (const policy of POLICIES) {
  test(`${policy.title} preserves all live app-policy clauses`, async () => {
    const html = await render(policy.route);
    const article = html.match(/<article\b[^>]*class="legal-page"[^>]*>([\s\S]*?)<\/article>/)?.[1];
    assert.ok(article, "uses the existing legal reading surface");
    const sections = [...article.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)]
      .map(match => createHash("sha256").update(visibleText(match[1])).digest("hex"));
    assert.deepEqual(sections, policy.sections, `wording from ${policy.source} (${policy.sourceSha256})`);
    assert.equal([...article.matchAll(/<h1\b/g)].length, 1);
    assert.ok(article.includes(`<h1>${policy.title}</h1>`));
    assert.ok(visibleText(article).includes(`Last updated: ${policy.lastUpdated}`));
    assert.match(visibleText(article), /Moved to merchantcanvas\.com on November 15, 2026/);
    assert.doesNotMatch(article, /Draft|owner and legal review|bariis\.arslan@gmail\.com/);
    assert.ok(article.includes('href="mailto:support@merchantcanvas.com"'));
    assert.ok(article.includes('href="/docs/multitier-discounts"'));
    assert.ok(visibleText(article).includes("Support"));
    assert.match(article, /href="\/contact\?product=multitier-discounts(?:&amp;|&)intent=support"/);
    assert.ok(article.includes(`href="${policy.sibling}"`));
    assert.doesNotMatch(article, /href="https:\/\/multi-tier-discounts\.barisarslan\.com\.tr/);
    assert.ok(html.includes(`href="https://merchantcanvas.com${policy.route}"`));
  });
}

test("app privacy retains its optional support disclosure without loading chat", async () => {
  const html = await render(`${BASE}/privacy-policy`);
  assert.ok(html.includes('id="optional-support-chat"'));
  assert.ok(html.includes('href="https://www.tawk.to/privacy-policy/"'));
  assert.match(visibleText(html), /No chat connection is made until you choose to open it\./);
  assert.doesNotMatch(html, /(?:src|href)="https:\/\/(?:embed|va)\.tawk\.to/);
});

test("app privacy discloses server-only PostHog analytics without loading it", async () => {
  const html = await render(`${BASE}/privacy-policy`);
  assert.ok(html.includes('id="product-usage-analytics"'));
  assert.ok(html.includes('href="https://posthog.com/privacy"'));
  assert.match(visibleText(html), /no PostHog script runs in Shopify Admin, on your storefront or at checkout/);
  assert.doesNotMatch(html, /(?:src|href)="https:\/\/[a-z.-]*posthog\.com\/(?:static|array|i\/)/);
});

test("app privacy says what the daily order totals hold and for how long", async () => {
  const text = visibleText(await render(`${BASE}/privacy-policy`));
  assert.match(text, /total order value in your store's currency/);
  assert.match(text, /it includes tax if your prices include tax, and later refunds are not deducted/);
  assert.match(text, /pseudonymized order reference and the time we received it, apart from the totals, for up to 3 days/);
  assert.match(text, /Daily order counts and totals: Kept for 90 days\./);
});

test("app privacy says what happens to order references on a customer redact request", async () => {
  const text = visibleText(await render(`${BASE}/privacy-policy`));
  assert.match(text, /We delete the stored references to that customer's orders or replace them with random values/);
  assert.match(text, /Discount totals stay, without that link\./);
});

test("app privacy says what a campaign turn-off answer holds", async () => {
  const text = visibleText(await render(`${BASE}/privacy-policy`));
  assert.match(text, /If you turn off a recently saved campaign, the app may ask why\./);
  assert.match(text, /We do not store free text or customer data\./);
});

test("app privacy says what optional campaign alerts store and when it is deleted", async () => {
  const text = visibleText(await render(`${BASE}/privacy-policy`));
  assert.match(text, /If you never turn them on, we store no email address\./);
  assert.match(text, /They contain no shopper data, review requests or promotions\./);
  assert.match(text, /The address is deleted when you turn alerts off, when you uninstall the app, or on a shop deletion request\./);
  assert.match(text, /An address you don't confirm is deleted after 7 days\./);
});

test("app privacy says what Shopify Sidekick passes to the app", async () => {
  const text = visibleText(await render(`${BASE}/privacy-policy`));
  assert.match(text, /pass it only the offer details it understood/);
  assert.match(text, /nothing is saved until you click Save/);
  assert.match(text, /goes to Shopify Sidekick only; we do not receive, store, or log it/);
});
