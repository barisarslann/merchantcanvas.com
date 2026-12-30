/**
 * Explicitly invoked importer for the BundleCanvas merchant guide and app privacy policy.
 * Reads Markdown from the BundleCanvas repository with read-only `git show`; never runs a
 * mutating Git command there and never writes outside this repository.
 * Builds use the checked-in JSON, not the other repository. An import is a reviewed content
 * update, not a build step.
 *
 *   node scripts/import-bundlecanvas-help.mjs --ref=<git ref or commit>
 *
 * The small Markdown subset becomes allowlisted HTML; anything else stops the import. So do a
 * link to a page or heading that does not exist, a screenshot placeholder and a leftover
 * "To confirm on a live store" section. Fields in square brackets that the owner still has to
 * fill in are listed in the policy's `openFields`; the policy page cannot be published with one.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { realpath, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GUIDE = "/docs/bundlecanvas";
const SLUGS = [
  "getting-started", "box-types", "add-to-your-theme", "box-links", "gift-note",
  "orders-and-stock", "box-watch", "shopify-flow", "limits", "leaving-bundlecanvas",
];
const sourceRepo = "F:/Shopify/bundle-canvas";
const projectRoot = await realpath(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."));
const ref = process.argv.find((arg) => arg.startsWith("--ref="))?.slice(6) ?? "origin/main";
assert(/^[A-Za-z0-9._/-]+$/.test(ref) && !ref.startsWith("-"), "Unexpected ref");

const git = (...args) => execFileSync("git", ["-C", sourceRepo, ...args], { encoding: "utf8", maxBuffer: 4 * 1024 * 1024 });
const commit = git("rev-parse", "--verify", `${ref}^{commit}`).trim();
assert(/^[0-9a-f]{40}$/.test(commit), "Ref did not resolve to a commit");

const escapeHtml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// GitHub's heading ids, which the links between the source pages use.
const headingId = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/\s/g, "-");

function inline(text, page) {
  const code = [];
  let html = text.replace(/`([^`]+)`/g, (_, value) => `\u0000${code.push(escapeHtml(value)) - 1}\u0000`);
  assert(!html.includes("`"), `${page.slug}: unclosed code: ${text}`);
  assert(!/<[a-z/!]/i.test(html), `${page.slug}: raw HTML: ${text}`);
  html = escapeHtml(html).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    if (/^https:\/\/help\.shopify\.com\/[\w/#.-]+$/.test(href)) return `<a href="${href}">${label}</a>`;
    const target = href.match(/^(?:([a-z0-9-]+)\.md)?(?:#([\p{L}\p{N}_-]+))?$/u);
    assert(target && (target[1] || target[2]), `${page.slug}: unexpected link ${href}`);
    const slug = target[1] ?? page.slug;
    page.links.push({ slug, id: target[2] });
    return `<a href="${GUIDE}/${slug}${target[2] ? `#${target[2]}` : ""}">${label}</a>`;
  });
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  assert(!html.includes("**"), `${page.slug}: unsupported emphasis: ${text}`);
  return html.replace(/\u0000(\d+)\u0000/g, (_, index) => `<code>${code[Number(index)]}</code>`);
}

function convert(markdown, slug) {
  const page = { slug, links: [], headings: [] };
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  // The note to the owner above the policy is a quote block; it is never published.
  while (/^>|^\s*$/.test(lines[0] ?? "")) lines.shift();
  page.title = lines.shift()?.match(/^# (.+)$/)?.[1];
  assert(page.title, `${slug}: the first line must be the page title`);
  assert(!/^\[screenshot|^## To confirm on a live store/m.test(lines.join("\n")), `${slug}: the page is not ready to publish`);

  const out = [];
  let paragraph = [];
  let list = null;
  const flush = () => {
    if (paragraph.length) out.push(`<p>${inline(paragraph.join(" "), page)}</p>`);
    paragraph = [];
    if (list) out.push(`<${list.tag}>${list.items.map(({ html, children }) => `<li>${html}${children.length ? `<ul>${children.map((child) => `<li>${child}</li>`).join("")}</ul>` : ""}</li>`).join("")}</${list.tag}>`);
    list = null;
  };
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.trim()) {
      const next = lines.slice(index + 1).find((candidate) => candidate.trim()) ?? "";
      if (!list || !(list.tag === "ol" ? /^\d+\. / : /^- /).test(next)) flush();
      continue;
    }
    const heading = line.match(/^(#{2,3}) (.+)$/);
    if (heading) {
      flush();
      const text = heading[2].replace(/\*\*/g, "");
      const id = headingId(text);
      assert(id && !page.headings.some((other) => other.id === id), `${slug}: heading id ${id}`);
      page.headings.push({ id, level: heading[1].length, label: text });
      out.push(`<h${heading[1].length} id="${id}">${inline(text, page)}</h${heading[1].length}>`);
      continue;
    }
    if (line.startsWith("|")) {
      flush();
      const rows = [];
      while (lines[index]?.startsWith("|")) rows.push(lines[index++].replace(/^\||\|\s*$/g, "").split("|").map((cell) => cell.trim()));
      index -= 1;
      assert(rows.length >= 3 && rows[1].every((cell) => /^:?-+:?$/.test(cell)) && rows.every((row) => row.length === rows[0].length), `${slug}: malformed table`);
      const cells = (row, tag, attributes = "") => row.map((cell) => `<${tag}${attributes}>${inline(cell, page)}</${tag}>`).join("");
      out.push(`<div class="table-wrap"><table><thead><tr>${cells(rows[0], "th", ' scope="col"')}</tr></thead><tbody>${rows.slice(2).map((row) => `<tr>${cells(row, "td")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    const nested = line.match(/^ {2,4}- (.+)$/);
    if (nested) {
      assert(list, `${slug}: nested item without a parent`);
      list.items.at(-1).children.push(inline(nested[1], page));
      continue;
    }
    const item = line.match(/^(\d+\.|-) (.+)$/);
    if (item) {
      const tag = item[1] === "-" ? "ul" : "ol";
      if (paragraph.length || (list && list.tag !== tag)) flush();
      list ??= { tag, items: [] };
      list.items.push({ html: inline(item[2], page), children: [] });
      continue;
    }
    assert(!/^(\s|#|>|```|!)/.test(line), `${slug}: unsupported line: ${line}`);
    if (list) flush();
    paragraph.push(line.trim());
  }
  flush();
  page.html = out.join("\n");
  return page;
}

// The page shows the date itself.
const withoutDate = (markdown) => {
  assert(/^Last updated: .+$/m.test(markdown), "The policy has no date line");
  return markdown.replace(/^Last updated: .+$/m, "");
};
const read = (file) => git("show", `${commit}:${file}`);
const pages = SLUGS.map((slug) => convert(read(`docs/help/${slug}.md`), slug));
const policy = convert(withoutDate(read("docs/app-store/privacy-policy.md")), "privacy-policy");
for (const page of [...pages, policy]) {
  for (const { slug, id } of page.links) {
    const target = pages.find((other) => other.slug === slug);
    assert(target, `${page.slug}: no page ${slug}`);
    assert(!id || target.headings.some((heading) => heading.id === id), `${page.slug}: no heading ${slug}#${id}`);
  }
}
const source = (page, sourcePath) => ({
  slug: page.slug,
  title: page.title,
  sourcePath,
  toc: page.headings.filter(({ level }) => level === 2).map(({ id, label }) => ({ id, label })),
  html: page.html,
});
const openFields = [...new Set(policy.html.match(/\[[A-Z][A-ZÀ-Ý ]+\]/g) ?? [])];
const data = {
  sourceRepo: "bundle-canvas",
  sourceCommit: commit,
  pages: pages.map((page) => source(page, `docs/help/${page.slug}.md`)),
  policy: { ...source(policy, "docs/app-store/privacy-policy.md"), openFields },
};
await writeFile(path.join(projectRoot, "app/content/bundlecanvas-help.json"), `${JSON.stringify(data, null, 2)}\n`);
console.log(JSON.stringify({ commit, pages: data.pages.map(({ slug, toc }) => `${slug} (${toc.length})`), openFields }, null, 2));
