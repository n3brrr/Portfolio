// Fails when a link or a public file used by the site is broken.
// Usage: node scripts/check-links.mjs [file or folder...]
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = process.argv.slice(2);
if (roots.length === 0) roots.push("src/data", "README.md");

const TIMEOUT_MS = 15_000;
const ATTEMPTS = 3;
// These answers mean "no bots", not "no page" (LinkedIn always sends 999).
const BLOCKED = new Set([401, 403, 429, 999]);

const listFiles = (path) =>
  statSync(path).isDirectory()
    ? readdirSync(path).flatMap((name) => listFiles(join(path, name)))
    : [path];

const links = new Map();
const assets = new Map();
for (const file of roots.flatMap(listFiles)) {
  const text = readFileSync(file, "utf8");
  for (const [url] of text.matchAll(/https?:\/\/[^\s"'`<>)\]]+/g)) {
    if (!/^https?:\/\/(localhost|127\.0\.0\.1)/.test(url)) links.set(url, file);
  }
  for (const [, path] of text.matchAll(/(?:logoUrl|avatarUrl|image|cvUrl): "([^"]+)"/g)) {
    assets.set(path, file);
  }
}

if (links.size === 0) {
  console.error("No links found: check the paths.");
  process.exit(1);
}

async function check(url) {
  let reason;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": "Mozilla/5.0 (compatible; link-check)" },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      await response.body?.cancel();
      if (response.ok) return { state: "ok" };
      if (BLOCKED.has(response.status)) return { state: "blocked", reason: response.status };
      reason = response.status;
      if (response.status < 500) break;
    } catch (error) {
      reason = error.cause?.code ?? error.name;
    }
    if (attempt < ATTEMPTS) await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
  }
  return { state: "broken", reason };
}

let broken = 0;
for (const [path, file] of assets) {
  // Without the leading slash the file is looked up under the current page (/projects/...).
  const reason = !path.startsWith("/")
    ? "must start with /"
    : !existsSync(join("public", path)) && "missing file";
  if (reason) {
    broken++;
    console.error(`BROKEN  ${path} (${reason}) in ${file}`);
  }
}

const results = await Promise.all(
  [...links].map(async ([url, file]) => ({ url, file, ...(await check(url)) })),
);
for (const { url, file, state, reason } of results) {
  if (state === "ok") continue;
  if (state === "broken") broken++;
  const log = state === "broken" ? console.error : console.warn;
  log(`${state === "broken" ? "BROKEN " : "UNSURE "} ${url} (${reason}) in ${file}`);
}

console.log(`${links.size} links and ${assets.size} files checked, ${broken} broken.`);
process.exitCode = broken ? 1 : 0;
