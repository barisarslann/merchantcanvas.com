// The shared root layout writes lang="en" on every page. After the static
// export this sets lang="tr" on the pages under /tr/, so a crawler or screen
// reader gets the right language without running JavaScript.
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

export function setPageLanguage(html, language) {
  const result = html.replace(/(<html\b[^>]*\blang=")[^"]*(")/i, `$1${language}$2`);
  if (!new RegExp(`<html\\b[^>]*\\blang="${language}"`, "i").test(result))
    throw new Error("The page has no html lang attribute to set");
  return result;
}

async function run(root = "out/tr") {
  const entries = await readdir(root, { recursive: true });
  const pages = entries.filter((entry) => entry.endsWith(".html"));
  if (!pages.length) throw new Error(`No Turkish pages found in ${root}`);
  for (const page of pages) {
    const file = path.join(root, page);
    await writeFile(file, setPageLanguage(await readFile(file, "utf8"), "tr"));
  }
  console.log(`Page language set to tr: ${pages.join(", ")}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await run();
