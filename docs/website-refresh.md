# Website refresh

## Plan and progress

- [x] Inspect clean Git baseline, Astro architecture, content, assets and integrations.
- [x] Preserve static Astro, Tailwind tokens, geometric identity and existing image pipeline.
- [x] Add shared service content, five service pages and Service Areas.
- [x] Refresh Home, Services, About, Portfolio and Contact.
- [x] Remove public pricing from data, markup and inquiry choices.
- [x] Integrate navigation, footer, local SEO and inquiry selection.
- [x] Independent source review and corrections.
- [x] Complete final build, generated output checks and representative browser verification; limitations recorded below.

## Architecture

Astro 7 static output with Tailwind 4, astro-icon, astro-seo and sitemap integration. No framework islands, database or CMS were introduced. Existing UI primitives, navy/cyan tokens, Manrope/JetBrains fonts, logo, project screenshots and image optimization are retained. No dependencies changed.

`src/data/services/services.ts` owns service definitions and page content; `src/pages/services/[slug].astro` statically renders the five allowed slugs. Packages remain in `src/data/services/packages.ts`, without price fields. Existing TypeScript project definitions retain seven portfolio routes and original project statuses. `src/data/business.ts` owns business identity and service areas for global schema. Navigation and footer derive service destinations from shared data.

Existing pages changed: Home, Services, About, Portfolio and Contact. New pages: `/services/web-development`, `/services/website-redesign`, `/services/maintenance-hosting`, `/services/website-assessments`, `/services/custom-software`, `/service-areas`. No future Resources or e-commerce pages are published.

Astro redirects preserve `/projects` and matching `/projects/[slug]` aliases. Static deployments emit redirect documents; confirm the actual host's handling before release if HTTP 301 responses are required. Existing `/portfolio` URLs are unchanged. No deployment configuration or external service settings were changed.

## Contact and analytics

Web3Forms delivery uses the existing `PUBLIC_WEB3FORMS_KEY` and honeypot. The form keeps optional business/location/preferences, requires name/email/inquiry/message, requires an HTTP(S) website URL for free reviews, and offers conditional package selection. `src/data/inquiries.ts` centralizes allowlisted query aliases, including legacy `service=support` and `package=custom-development`. Status/errors persist, repeated in-flight submissions are blocked, and failures preserve input. JavaScript initializes query selections on the static contact page. Native HTML validation/provider form action remain a fallback; JavaScript-dependent conditional requirements and preselection are not available without JavaScript.

Existing GoatCounter is retained. No new tracking provider or personal-data events were added. Local development is excluded by GoatCounter. Dedicated conversion event instrumentation is deferred until event definitions and the existing analytics configuration can be verified.

## Content and SEO

Website packages use project-specific quotes; support plans show included time and scope without numeric fees. Hosting is separate or combined; existing third-party sites require technical review. Free high-level reviews and paid fixed-scope assessments are distinguished. Basic content assistance replaces standalone copywriting and logo services. Local positioning targets Crawfordsville and Montgomery County with regional meetings subject to availability and remote projects welcome.

Global canonical/social metadata and Organization/WebSite schema remain in Layout. Service pages add Service and breadcrumb schema; sitemap automatically includes completed routes. No residential address, opening hours, invented results/reviews or pricing schema was added. Historical project data remains intact.

## Manual configuration and deferred work

- Provide the verified Google Business Profile URL before adding a footer or structured-data link. None was found in the repository.
- Confirm privacy/legal content with appropriate advice. No Privacy or Terms pages existed. Actual integrations include Web3Forms (inquiry contents, provider delivery), GoatCounter (page analytics) and the hosting provider (request/log processing). Confirm data retention, controller contact, provider terms, hosting location and applicable requirements before publishing legal commitments. The form now includes a short factual delivery notice; it is not a full privacy policy.
- Keep deployment Web3Forms environment configuration. No live test inquiries were sent; provider receipt and domain settings need an authorized delivery test before release.
- Ron McKee Auction Service remains unpublished pending exact attribution, publication permission and authorized screenshots. The public reference repository listing confirms a Keystatic configuration file. Reading that file and README through the web tool failed, so configuration details were not verified. No employer code, assets or configuration values were copied.
- No Astro content collections currently exist; project/service content uses typed modules. Future Resources should use an Astro content collection with a schema for title, description, publication date, draft state, slug, image and body, rendered through `/resources/[slug]`. Exclude drafts from static paths and indexes. Add the index/navigation only with useful finished articles.
- Keystatic is a reasonable future editor for Git-backed Markdown resources and galleries if frequent self-service edits justify it. Evaluate editing permissions, preview, media paths, deployment/authentication and current Astro compatibility in a separate change. Do not migrate the present site merely to add an editor.
- Research and validate a commerce integration before advertising `/services/ecommerce`. Future scope may cover catalogs, hosted checkout, Shopify-backed stores, product/inventory management and shipping; no existing Shopify expertise is claimed.

## Verification

Baseline `npm run build`: passed, 12 pages. Integrated build: passed, 18 pages before legacy redirects. `npm run astro -- check`: 0 errors, 0 warnings, one pre-existing unused Icon hint in ProjectHero. There are no repository lint, format or test scripts. Existing Prettier can format TypeScript but lacks an Astro formatter. See final verification entries for checks after integration.

## Suggested commit groups

1. Shared service content, packages, reusable service sections and five service pages.
2. Home/About/Portfolio content and accurate employment/independent presentation.
3. Navigation/footer, business schema, service areas, accessibility and legacy redirects.
4. Contact query handling, conditional form validation and delivery states.
5. Verification and maintenance documentation.

### Final QA and limitations

- `npm run build` passed: 18 content pages plus eight static redirect documents. Existing seven project routes are preserved.
- `node scripts/verify-site.mjs` passed: 18 content pages, eight redirects, 1,015 internal references and 18 valid JSON-LD blocks; required routes, titles/descriptions/canonicals, fragments, sitemap exclusions, prices and obsolete business geography checked.
- `npm run astro -- check`: zero errors/warnings, one existing unused Icon hint in ProjectHero. No dependencies were installed or upgraded. `git diff --check` passed; Git reports normal LF-to-CRLF conversion notices.
- Fourteen inquiry query cases passed with Node's TypeScript stripping, including all website packages, quote/review, maintenance/hosting/support, redesign, assessment, software, legacy custom-development and invalid/prototype-like input.
- In local Chrome, inspected Home and Contact at 320, 375, 430, 768, 1024, 1280, 1440 and 1920 pixel emulated widths. Captured services overview at representative widths, website development and maintenance/hosting at 320/768/1440, and the remaining service pages, About, Portfolio and Service Areas at 320/1440 while exercising intermediate width changes. These are representative visual checks, not a complete full-page screenshot matrix at every width.
- Confirmed mobile menu, nested Services disclosure, desktop disclosure, Escape close, FAQ expansion, review preselection/required URL and empty-form field errors in the rendered browser. All three website packages selected correctly in the browser; maintenance/hosting queries selected the appropriate inquiry and hid the package field. A 320px screenshot confirms the tightened hero shows its quote CTA within an 800px viewport; mobile form fields also fit the viewport.
- Browser screenshots were emitted by the computer-use tool, with no QA files placed in production assets. Baseline screenshot was not captured before concurrent edits. The in-app browser could not access localhost; native Chrome was used. Background Astro start/status/log commands were attempted, but status reporting across tool sessions was inconsistent despite the local page loading in Chrome.
- No real form delivery was attempted. Live receipt, spam delivery behavior, mocked async success/error/timeout paths, full screen-reader behavior, full cross-browser coverage, complete keyboard tab-order audit, formal WCAG compliance and Lighthouse/performance scores remain unverified. No measured speed improvement or certification is claimed. Existing static rendering, responsive optimized screenshots, image dimensions, lazy loading and fonts are retained; no framework hydration was added.
- Independent source review corrected personal-site employment categorization, related project attribution/status, overview aria-current and removed service fragment links. Final changes remain uncommitted; no push or deployment occurred.

