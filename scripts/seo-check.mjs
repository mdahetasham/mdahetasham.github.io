/**
 * Post-build SEO regression guard for the static GitHub Pages portfolio.
 * Run with: node scripts/seo-check.mjs
 */
import { readFileSync, existsSync } from "node:fs";

const errors = [];
const checks = [];

function assert(condition, message) {
  if (condition) {
    checks.push(`PASS: ${message}`);
  } else {
    errors.push(`FAIL: ${message}`);
  }
}

function decodeEntities(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&#39;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

assert(existsSync("dist/index.html"), "dist/index.html exists");
if (!existsSync("dist/index.html")) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const html = readFileSync("dist/index.html", "utf8");
const body = html.slice(html.indexOf("<body"), html.indexOf("</body>"));
const markup = body
  .replace(/<script[\s\S]*?<\/script>/g, "")
  .replace(/<style[\s\S]*?<\/style>/g, "");

const title = decodeEntities(html.match(/<title>([^<]+)/)?.[1] ?? "");
const description = decodeEntities(
  html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? "",
);
const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
const h1s = [...markup.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) =>
  decodeEntities(m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()),
);

assert(title.length >= 40 && title.length <= 60, `Title length 40-60 (${title.length})`);
assert(
  title.includes("Mohammed Ahetasham Uddin"),
  "Title front-loads primary entity",
);
assert(
  description.length >= 100 && description.length <= 155,
  `Meta description length 100-155 (${description.length})`,
);
assert(
  canonical === "https://mdahetasham.github.io/",
  `Canonical is production URL (${canonical})`,
);
assert(h1s.length === 1, `Exactly one H1 (${h1s.length})`);
assert(
  h1s[0]?.includes("Mohammed Ahetasham Uddin"),
  "H1 contains primary entity",
);
assert(html.includes('<html lang="en">'), "Document language declared");
assert(html.includes('<meta name="viewport" content="width=device-width'), "Viewport declared");
assert(html.includes('property="og:image" content="https://mdahetasham.github.io/og.image.png"'), "Open Graph image set");
assert(html.includes('name="twitter:card" content="summary_large_image"'), "Twitter card set");

const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
assert(jsonLd.length >= 2, `JSON-LD blocks present (${jsonLd.length})`);
let parsedLd = [];
try {
  parsedLd = jsonLd.flatMap((m) => {
    const parsed = JSON.parse(m[1]);
    return Array.isArray(parsed) ? parsed : [parsed];
  });
  assert(true, "All JSON-LD blocks parse as valid JSON");
} catch (error) {
  assert(false, `JSON-LD parses as valid JSON (${error.message})`);
}
assert(parsedLd.length >= 4, `JSON-LD entities present (${parsedLd.length})`);
for (const type of ["Person", "Organization", "WebSite", "ItemList"]) {
  assert(
    parsedLd.some((node) => node["@type"] === type),
    `JSON-LD includes ${type}`,
  );
}

const anchors = [...markup.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
for (const domain of ["https://f9xr.org/", "https://www.gitam.edu", "https://www.accaglobal.com"]) {
  const matches = anchors.filter((a) => a.includes(`href="${domain}"`));
  const dofollow = matches.filter((a) => !/rel="[^"]*(nofollow|sponsored|ugc)/.test(a));
  assert(dofollow.length >= 1, `Dofollow link present: ${domain} (${dofollow.length})`);
}

for (const a of anchors) {
  if (a.includes('target="_blank"')) {
    assert(
      /rel="[^"]*noopener[^"]*"/.test(a),
      `External link has noopener: ${a.slice(0, 120)}`,
    );
  }
}

const spacingIssues = [
  ...markup.matchAll(
    /([A-Za-z0-9.,;:!?])<(?:span|a|strong|em|b|i|code)\b[^>]*>|<\/(?:span|a|strong|em|b|i|code)>([A-Za-z0-9(])/g,
  ),
];
assert(spacingIssues.length === 0, `No inline-tag whitespace collisions (${spacingIssues.length})`);

const images = [...markup.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
for (const img of images) {
  assert(
    /alt="[^"]+"/.test(img) && /width="\d+"/.test(img) && /height="\d+"/.test(img),
    `Image has alt, width, height: ${img.slice(0, 100)}`,
  );
}

for (const placeholder of [
  "Your Name",
  "placehold.co",
  "YOUR_FORM_ID",
  "themewagon.github.io/dark-minimal",
  "spotify.com",
]) {
  assert(!html.includes(placeholder), `No placeholder left: ${placeholder}`);
}

assert(!html.includes("LikeButton"), "Unconfigured Firebase island not loaded");

const robots = existsSync("dist/robots.txt") ? readFileSync("dist/robots.txt", "utf8") : "";
assert(
  robots.includes("Sitemap: https://mdahetasham.github.io/sitemap.xml"),
  "robots.txt declares sitemap",
);
assert(!/Disallow:\s*\//.test(robots), "robots.txt does not block crawling");

const sitemap = existsSync("dist/sitemap.xml") ? readFileSync("dist/sitemap.xml", "utf8") : "";
assert(
  sitemap.includes("<loc>https://mdahetasham.github.io/</loc>") &&
    sitemap.includes("<lastmod>"),
  "sitemap.xml lists canonical with lastmod",
);

const llms = existsSync("dist/llms.txt") ? readFileSync("dist/llms.txt", "utf8") : "";
assert(
  llms.includes("Mohammed Ahetasham Uddin") && llms.includes("https://f9xr.org/"),
  "llms.txt is deployed with profile and citation links",
);

assert(existsSync("dist/404.html"), "Custom 404.html exists");
if (existsSync("dist/404.html")) {
  const notFound = readFileSync("dist/404.html", "utf8");
  assert(notFound.includes('name="robots" content="noindex'), "404.html is noindex");
}

console.log(checks.join("\n"));
if (errors.length) {
  console.error("\n" + errors.join("\n"));
  process.exit(1);
}
console.log(`\nAll ${checks.length} SEO checks passed.`);
