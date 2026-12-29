import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

// Run after `npm run build`. Checks generated files without network requests,
// browser dependencies, contact submissions, or reading environment files.
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const origin = "https://www.triangulatedstudio.com";
const projectSlugs = [
  "anthony-felker",
  "monarch-media",
  "southard-homes",
  "quality-landscape-and-leisure",
  "timepunch",
  "portfolio-generator",
  "rpg-engine",
];
const serviceSlugs = [
  "web-development",
  "website-redesign",
  "maintenance-hosting",
  "website-assessments",
  "custom-software",
];
const expectedPages = [
  "/",
  "/about/",
  "/contact/",
  "/portfolio/",
  "/services/",
  "/service-areas/",
  ...projectSlugs.map((slug) => `/portfolio/${slug}/`),
  ...serviceSlugs.map((slug) => `/services/${slug}/`),
];
const redirects = new Map([
  ["/projects/", "/portfolio"],
  ...projectSlugs.map((slug) => [`/projects/${slug}/`, `/portfolio/${slug}`]),
]);
const failures = [];
let checkedReferences = 0;
let checkedSchemas = 0;

function assert(condition, route, message) {
  if (!condition) failures.push(`${route}: ${message}`);
}

function decode(value) {
  return value.replace(
    /&(?:amp|quot|apos|lt|gt|#\d+|#x[\da-f]+);/gi,
    (entity) => {
      const named = {
        "&amp;": "&",
        "&quot;": '"',
        "&apos;": "'",
        "&lt;": "<",
        "&gt;": ">",
      };
      if (named[entity.toLowerCase()]) return named[entity.toLowerCase()];
      const hex = entity.toLowerCase().startsWith("&#x");
      const point = Number.parseInt(
        entity.slice(hex ? 3 : 2, -1),
        hex ? 16 : 10,
      );
      return Number.isFinite(point) && point <= 0x10ffff
        ? String.fromCodePoint(point)
        : entity;
    },
  );
}

function attributes(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(
      (match) => [
        match[1].toLowerCase(),
        decode(match[2] ?? match[3] ?? match[4]),
      ],
    ),
  );
}

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = join(directory, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}

function localFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return undefined;
  }
  const candidate = resolve(root, `.${decoded}`);
  if (candidate !== root && !candidate.startsWith(`${root}${sep}`))
    return undefined;
  for (const option of [
    candidate,
    join(candidate, "index.html"),
    `${candidate}.html`,
  ]) {
    if (existsSync(option) && statSync(option).isFile()) return option;
  }
  return undefined;
}

if (!existsSync(root)) {
  console.error(
    "Site verification failed: dist is missing. Run npm run build first.",
  );
  process.exit(1);
}

const htmlFiles = walk(root).filter((file) => file.endsWith(".html"));
const titles = new Set();
const descriptions = new Set();
const canonicals = new Set();
const actualContentRoutes = new Set();
const actualRedirectRoutes = new Set();
const textCache = new Map();
const read = (file) => {
  if (!textCache.has(file)) textCache.set(file, readFileSync(file, "utf8"));
  return textCache.get(file);
};

for (const file of htmlFiles) {
  const path = relative(root, file).split(sep).join("/");
  const route = `/${path.replace(/index\.html$/, "")}`;
  const html = read(file);
  const tags = [...html.matchAll(/<[a-z][^>]*>/gi)].map((match) => match[0]);
  const metas = tags.filter((tag) => /^<meta\b/i.test(tag)).map(attributes);
  const links = tags.filter((tag) => /^<link\b/i.test(tag)).map(attributes);
  const canonical = links.filter((link) => link.rel === "canonical");
  const refresh = metas.find(
    (meta) => meta["http-equiv"]?.toLowerCase() === "refresh",
  );

  if (refresh) {
    actualRedirectRoutes.add(route);
    const target = redirects.get(route);
    assert(Boolean(target), route, "unexpected redirect document");
    assert(
      refresh.content === `0;url=${target}`,
      route,
      "incorrect redirect destination",
    );
    assert(
      canonical.length === 1 && canonical[0].href === `${origin}${target}`,
      route,
      "incorrect redirect canonical",
    );
    assert(
      metas.some(
        (meta) =>
          meta.name === "robots" && /\bnoindex\b/.test(meta.content ?? ""),
      ),
      route,
      "redirect lacks noindex",
    );
  } else {
    actualContentRoutes.add(route);
    const titleMatches = [
      ...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi),
    ];
    const title = decode(titleMatches[0]?.[1] ?? "").trim();
    const descriptionTags = metas.filter((meta) => meta.name === "description");
    const description = descriptionTags[0]?.content?.trim();
    assert(
      titleMatches.length === 1 && Boolean(title),
      route,
      "missing or duplicate title element",
    );
    assert(!titles.has(title), route, "title is not unique");
    assert(
      descriptionTags.length === 1 && Boolean(description),
      route,
      "missing or duplicate meta description",
    );
    assert(
      !descriptions.has(description),
      route,
      "meta description is not unique",
    );
    assert(
      canonical.length === 1 && canonical[0].href === `${origin}${route}`,
      route,
      "canonical does not match page URL",
    );
    assert(
      !canonicals.has(canonical[0]?.href),
      route,
      "canonical is not unique",
    );
    assert(
      (html.match(/<h1\b/gi) ?? []).length === 1,
      route,
      "page must contain exactly one h1",
    );
    titles.add(title);
    descriptions.add(description);
    canonicals.add(canonical[0]?.href);

    // Historical locations may remain in project case studies. Other public
    // pages must not retain the former studio service-area targeting.
    if (!route.startsWith("/portfolio/")) {
      assert(
        !/Terre Haute|\bBrazil\b|Vigo County|Clay County/i.test(html),
        route,
        "obsolete studio geography",
      );
    }
    const normalized = decode(html);
    assert(
      !/(?:\$\s*\d|\bUSD\s*\d|\d[\d,.]*\s*(?:dollars|USD)\b|most\s+popular)/i.test(
        normalized,
      ),
      route,
      "public numeric pricing or unsupported popularity claim",
    );
    assert(
      !/"(?:price|lowPrice|highPrice|priceRange)"\s*:\s*"?[$\d]/i.test(
        normalized,
      ),
      route,
      "numeric pricing in published structured data",
    );
    const schemas = [
      ...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi),
    ].filter((match) => attributes(match[1]).type === "application/ld+json");
    assert(schemas.length > 0, route, "missing JSON-LD");
    for (const schema of schemas) {
      try {
        JSON.parse(schema[2]);
        checkedSchemas++;
      } catch {
        failures.push(`${route}: invalid JSON-LD`);
      }
    }
  }

  for (const tag of tags) {
    const attrs = attributes(tag);
    for (const attribute of ["href", "src"]) {
      const value = attrs[attribute];
      if (value === undefined || value.startsWith("//")) continue;
      assert(
        Boolean(value.trim()) && value !== "#",
        route,
        `empty or placeholder ${attribute}`,
      );
      let url;
      try {
        url = new URL(value, `${origin}${route}`);
      } catch {
        failures.push(`${route}: invalid ${attribute} URL`);
        continue;
      }
      if (url.origin !== origin || !["http:", "https:"].includes(url.protocol))
        continue;
      const target = localFile(url.pathname);
      checkedReferences++;
      assert(
        Boolean(target),
        route,
        `unresolved internal ${attribute} path ${url.pathname}`,
      );
      if (!target || !url.hash) continue;
      let fragment;
      try {
        fragment = decodeURIComponent(url.hash.slice(1));
      } catch {
        failures.push(`${route}: invalid fragment encoding`);
        continue;
      }
      const fragmentIds = [
        ...read(target).matchAll(
          /<(?:[a-z][^>]*?)\b(?:id|name)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi,
        ),
      ].map((match) => decode(match[1] ?? match[2]));
      assert(
        fragmentIds.includes(fragment),
        route,
        `unresolved internal fragment on ${url.pathname}`,
      );
    }
  }
}

assert(actualContentRoutes.size === 18, "site", "expected 18 content pages");
assert(
  actualRedirectRoutes.size === 8,
  "site",
  "expected eight legacy redirect documents",
);
for (const route of expectedPages)
  assert(
    actualContentRoutes.has(route),
    route,
    "required content page missing",
  );
for (const route of redirects.keys())
  assert(actualRedirectRoutes.has(route), route, "required redirect missing");

const sitemapFiles = walk(root).filter((file) => /sitemap.*\.xml$/.test(file));
assert(sitemapFiles.length > 0, "sitemap", "missing generated sitemap");
const sitemapUrls = sitemapFiles.flatMap((file) =>
  [...read(file).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
    decode(match[1]),
  ),
);
for (const route of expectedPages)
  assert(
    sitemapUrls.includes(`${origin}${route}`),
    route,
    "content page missing from sitemap",
  );
assert(
  !sitemapUrls.some((url) => new URL(url).pathname.startsWith("/projects")),
  "sitemap",
  "legacy redirects must not be indexed",
);

if (failures.length) {
  console.error(`Site verification failed (${failures.length} checks):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(
    `Site verification passed: ${actualContentRoutes.size} content pages, ${actualRedirectRoutes.size} redirects, ${checkedReferences} internal references, ${checkedSchemas} JSON-LD blocks.`,
  );
}
