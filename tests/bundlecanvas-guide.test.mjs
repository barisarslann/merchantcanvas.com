import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";

const help = JSON.parse(await readFile(new URL("../app/content/bundlecanvas-help.json", import.meta.url), "utf8"));
const { default: worker } = await import(new URL("../dist/server/index.js", import.meta.url).href);

async function render(path) {
  const response = await worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  return { status: response.status, html: await response.text() };
}

const main = (html) => html.slice(html.indexOf("<main"), html.indexOf("</main>"));

test("every imported page has its own address and is listed in the guide", async () => {
  const index = main((await render("/docs/bundlecanvas")).html);
  assert.equal(help.pages.length, 10);
  for (const page of help.pages) {
    assert.match(index, new RegExp(`href="/docs/bundlecanvas/${page.slug}"`), page.slug);
    const { status, html } = await render(`/docs/bundlecanvas/${page.slug}`);
    assert.equal(status, 200, page.slug);
    assert.match(main(html), new RegExp(`href="/docs/bundlecanvas/${page.slug}" aria-current="page"`), page.slug);
    for (const { id } of page.toc) {
      assert.equal(main(html).split(`<h2 id="${id}"`).length, 2, `${page.slug}#${id}`);
      assert.ok(main(html).includes(`href="#${id}"`), `${page.slug} links to #${id}`);
    }
  }
  assert.equal((await render("/docs/bundlecanvas/no-such-page")).status, 404);
});

test("links inside the guide lead to a page and heading that exist", () => {
  for (const page of [...help.pages, help.policy]) {
    for (const [, href] of page.html.matchAll(/href="([^"]+)"/g)) {
      if (href.startsWith("https://help.shopify.com/")) continue;
      const [, slug, id] = href.match(/^\/docs\/bundlecanvas\/([a-z-]+)(?:#(.+))?$/) ?? [];
      const target = help.pages.find((other) => other.slug === slug);
      assert.ok(target, `${page.slug}: ${href}`);
      if (id) assert.ok(target.html.includes(` id="${id}"`), `${page.slug}: ${href}`);
    }
  }
});

test("the guide and the policy hold no note to ourselves", async () => {
  assert.match(help.sourceCommit, /^[0-9a-f]{40}$/);
  for (const page of [...help.pages, help.policy]) {
    assert.doesNotMatch(page.html, /to confirm on a live store|\[screenshot|TODO|TBD|myshopify\.com/i, page.slug);
  }
  const { html } = await render("/apps/bundlecanvas/privacy-policy");
  assert.match(html, /Last updated: (?:<!-- -->)?\d{1,2} [A-Z][a-z]+ 20\d\d/);
  // A field the owner still has to fill in is listed, and the publishing build stops on it.
  const fields = main(html).replace(/<[^>]+>/g, "").match(/\[[A-Z][^\]]*\]/g) ?? [];
  assert.deepEqual([...new Set(fields)], help.policy.openFields);
  const check = spawnSync(process.execPath, ["scripts/check-bundlecanvas-policy.mjs"], { cwd: new URL("..", import.meta.url) });
  assert.equal(check.status, fields.length ? 1 : 0);
});

test("while BundleCanvas cannot be installed, the guide says so and sells nothing", async () => {
  for (const path of ["/docs/bundlecanvas", "/docs/bundlecanvas/getting-started"]) {
    const { html } = await render(path);
    assert.match(html, /cannot be installed/, path);
    assert.doesNotMatch(html, /apps\.shopify\.com\/bundlecanvas|"offers":|"downloadUrl":/, path);
  }
  const product = main((await render("/apps/bundlecanvas")).html);
  assert.match(product, /href="\/docs\/bundlecanvas"/);
  assert.match(product, /href="\/apps\/bundlecanvas\/privacy-policy"/);
});
