# Aarya Mody — From Data to Decisions

From Data to Decisions is Aarya Mody’s static portfolio for data analytics and engineering. Explore a six-stage interactive WebGL sculpture, five interactive case studies, twelve additional projects, a career timeline and a skills network. The command palette opens with Ctrl/Cmd + K. Theme and motion preferences are local to the visitor’s browser.

[Website](https://aaryamody.app/) · [Resume](assets/docs/AaryaMody_Resume.pdf) · [Design](DESIGN.md) · [Sources](docs/content-sources.md) · [Deployment](docs/hostinger-deploy.md)

## Develop

Use Node.js 24 and npm. Packaging also needs Python 3.10+ on PATH as `python`. Run `npm ci`, then `npm run serve`, and open http://127.0.0.1:4173/. The serve command builds before starting the local server. Rebuild and refresh after source edits.

Edit profile and project data in `src/content.mjs`. Page templates are in `src/render.mjs` and `src/observatory.mjs`. The pipeline renderer lives in `src/cosmos.mjs`. Global, component and layout styles live in `src/styles.css`, `src/observatory.css` and `src/universe.css`. For interactions, see `src/controls.mjs`, `src/main.mjs`, `src/demos.mjs` and `src/motion.mjs`. The initial HTML and browser controls share calculations in `src/demo-state.mjs`. Legacy destinations live in `src/routes.mjs`.

The build generates the homepage, case-study directory indexes, the sitemap, versioned assets and manifest version 2. It also generates logo exports, favicon formats, social previews, and third-party notices from canonical vectors and bundled font outlines. Include generated pages and assets with source changes. Edit the unversioned sources to regenerate hashed files.

The case studies offer these demonstrations.

- Prooflane: original recorded synthetic failure and approval flow, with English captions and a text transcript.
- DriftDoctor: dependency choice, repair reasoning, recorded validation and human review.
- StockPulse: three fictional seeded quarters, four metrics, deterministic changes and provenance.
- Vehicle Price Forecasting: published RMSE/MAE comparisons, two chronological folds and observed weekly median vehicle prices.
- Video Game Sales Dashboard: deterministic sample filters, regional totals, platform comparisons and filtered CSV export.

The deployed portfolio uses browser-local state and frozen fixtures. There is no framework, production server, database, analytics, market request or live AI call. SQL Practice stays in the archive. Navigation, evidence tables, native disclosures, resume and contact remain usable without JavaScript. Motion defaults to the operating system and supports an explicit System/Full/Reduced preference.

## Verify

Install browsers once with `npx playwright install --with-deps chrome firefox webkit`. CI uses bundled Chromium through `PLAYWRIGHT_CHROMIUM_CHANNEL=chromium`.

| Command | Purpose |
| --- | --- |
| `npm run build` | Generate identity and social assets, static pages, bundles, and final resource and page hashes |
| `npm run check` | Syntax, LF text, dependency pins, repository hygiene and generated integrity |
| `npm run build:check` | Compare every release file across two successive builds |
| `npm run test:release` | Fixture calculations/checksums, favicon decoding, corruption/MIME/route/rollback regressions |
| `npm run test:ci` | Seven browser/device configurations, interactions, accessibility and fallbacks |
| `npm test` | Browser checks plus reviewed Linux Chromium visual baselines |
| `npm run preview:capture` | All public pages at 320, 360, 390, 430, 768, 1024, 1440 and 1920 CSS pixels, plus demo states |
| `npm run audit:preview` | Dedicated preview; three Lighthouse samples per page and form factor |
| `npm run links:check` | Resources, fragments, contacts, documentation and external destinations |
| `npm run navigation:check` | Fresh contexts, initial HTTP status and expected destinations |
| `npm run redirects:check` | Legacy redirects, including empty and encoded query strings |
| `npm run verify:live` | Served pages/resource bytes, MIME types and expected routes |
| `npm run package:hostinger` | Complete byte-verified static upload |
| `npm run social:prepare` | Regenerate canonical brand assets and notices; rebuild afterward |

Reports use ignored `reports/local/` or `reports/live/` folders. Set `PORTFOLIO_REPORTS_DIR` to a unique directory under `reports/`. Targeted checks remain separate from final full-suite evidence. Review visual changes before updating Linux Chromium baselines; CI never approves new screenshots automatically.

Windows WebKit 26.5 in Playwright 1.61.1 throws a `Temporal.Duration` exception from its isolated native video-control time label before metadata loads. The Prooflane page check records only that exact platform, error and native stack as an annotated browser limitation, with the full stack attached. Site-script errors and changed stacks still fail. Linux WebKit and Chromium retain independent media/page checks; remove this narrow harness exception when the pinned Windows engine is fixed.

Target-aware tools accept `PORTFOLIO_BASE_URL` (default http://127.0.0.1:4173/) and `PORTFOLIO_REFERENCE_DIR` for an extracted rollback. Verification reads both version-1 historical manifests and version-2 multi-page manifests.

## Sources and identity

DM Sans and IBM Plex Mono are self-hosted WOFF2 files. The angular AM mark, outlined Aarya Mody wordmark, horizontal/reversed lockups, SVG/PNG/ICO favicons and Apple touch icon share a canonical identity source. Lucide is imported narrowly. The homepage uses local SVGs for the order comparison. Theme and motion controls store preferences in the browser when available.

The demonstrations use pinned public project evidence and clearly labelled fixtures. They are portfolio implementations of selected flows. Project covers are illustrations. The recording, source files and benchmark results are linked from the relevant case studies. Frozen fixture checksums, source revisions, optional one-time exporters and data limitations are documented in [content sources](docs/content-sources.md). Normal builds require Node only.

The resume and both portrait files retain their supplied bytes. Professional responsibilities, personal projects, courses, self-assessed languages and release qualifications retain their distinctions. Original code is [MIT](LICENSE); redistributed font/icon/animation notices accompany the release.

## Delivery

Prepare the verified Hostinger package using the [runbook](docs/hostinger-deploy.md). Production publication is separate. Recheck the recorded hosting HTTP 403 before live acceptance; local performance and browser emulation do not certify the public deployment or physical devices.

GitHub Actions checks Windows/Linux, browser engines, deterministic generation, retained Lighthouse thresholds and Hostinger packaging. It does not publish. Brag is available for an optional separate launch video; it is not a website dependency.
