// Stops the publishing build while the imported BundleCanvas privacy policy still has a field
// in square brackets that the owner has to fill in or approve.
import { readFile } from "node:fs/promises";

const { policy } = JSON.parse(await readFile(new URL("../app/content/bundlecanvas-help.json", import.meta.url), "utf8"));
if (policy.openFields.length) {
  console.error(`The BundleCanvas privacy policy is not ready to publish: ${policy.openFields.join(", ")}`);
  process.exit(1);
}
