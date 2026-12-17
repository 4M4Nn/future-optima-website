// Compiles legacy-redirects.mjs into public/_redirects (Cloudflare static
// assets format: "<source> <destination> <status>", one rule per line).
import { writeFileSync } from "node:fs";
import legacyRedirects from "../legacy-redirects.mjs";

const lines = legacyRedirects.map(
  ({ source, destination, permanent }) => `${source} ${destination} ${permanent ? 301 : 302}`,
);
writeFileSync(new URL("../public/_redirects", import.meta.url), `${lines.join("\n")}\n`);
console.log(`Wrote ${lines.length} redirects to public/_redirects`);
