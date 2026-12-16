# Zexergy 2.0 roadmap

## Foundation

- [x] Inspect branches, Pages configuration, theme, content, templates and toolchain. The archive and main share the pre-redesign revision. Production uses the custom domain and the Pages workflow.
- [x] Align Hugo with the vendored theme and retire legacy generators, posts, assets and templates on the redesign branch.
- [x] Build the accessible homepage, navigation and five sections using verified profile data.
- [x] Generate structured records, feeds, identity metadata and curated text exports.
- [x] Build and exercise the browser-only experiment infrastructure with a draft development example.
- [x] Document authoring, review, publication and retired paths. Validate a clean build and test in a browser.
- [x] Push the development branch and open [draft PR #4](https://github.com/hellogaga/hellogaga.github.io/pull/4) against main for owner review.

## Research and publications

- [x] Reconcile the supplied DOI records with publisher deposits, identify the editorial, and verify the owner-confirmed KTH doctoral thesis.
- [x] Build the Research overview, six selected papers and complete static bibliography. Add local filtering, BibTeX and explicit cross-references by permanent ID.
- [x] Generate publication JSON, ordered JSON-LD and AI discovery links from the canonical records. Integrate offline bibliography checks into the normal production validator.
- [x] Record source checks, citation corrections, verified identities and the pending chapter in the [publication verification report](publications-verification.md).

## Energy Lab experiments

- [x] Implement the Beyond Electrification peak-capacity comparison and the Not All Kilowatt-hours Are Equal constant-temperature exergy model as draft leaf bundles.
- [x] Add static reference results, model and chart source links, browser-only scenario downloads, numerical tests and catalogue integration.
- [x] Validate the models across their reference cases and input limits. Chrome exercised both experiments at 320, 390 and 1440 pixels in light and dark modes. Checks covered keyboard controls, reset, invalid inputs, resizing, downloads, static fallbacks and local-only requests. Axe-core 4.10.3 reported zero violations for its WCAG 2 A/AA and 2.1 A/AA rules at 320 and 1440 pixels.
- [x] Validate the clean production build with drafts excluded. A separate local build from a temporary copy verified the release paths, both JSON records, static publication links and inclusion in search, sitemap, RSS and AI indexes.
- [x] Set 11 December 2026 as the publication date for both experiments.
- Energy Flexibility and Storage still needs approved equations, datasets, ranges and validation cases.

## Branding and first Insight

- [x] Add the supplied light and dark header wordmarks and the square Z favicon, touch, app and social icons.
- [x] Add *Beyond Electrification: The Right Energy for the Right Purpose* as the first Insight draft and link the two companion experiments in context.
- [x] Check the wordmarks in both appearances across mobile and desktop widths. Validate local draft links, a simulated essay-only release and a simulated joint release with both experiments.
- [x] Set 11 December 2026 as the first Insight’s publication date and include it under Selected insights and projects.

## Electricity optimisation Insight

- Preview [When Everyone Optimises](http://localhost:1313/insights/when-everyone-optimises/) with `hugo server -D`. The [source article](https://github.com/hellogaga/study_when_everyone_optimizes/blob/4a28fa86c83901c666700522f0d9f266e41f622b/ARTICLE.md) compares 80% and 20% intraday correction for 1,000 households in SE4.
- Refresh the article, four charts, results and blank CSV template together from the same study revision. Check the five results CSVs against `results/metadata.json`. The simulation code and instructions live in the public study repository. Keep raw market data outside the site.
- Owner review and a publication date are pending.

## Owner content queue

- Review the public biography and education. Supply shareable career entries, achievements and affiliations as desired.
- Keep the Andaman Islands chapter in draft pending authorship evidence, as requested. Supply a Google Scholar or KTH DiVA person URL if available. Additional works and approved abstracts can be added individually.
- Supply public project descriptions, technologies, status and source or documentation links.
- Review historical backlinks and approve any redirects with a genuinely equivalent destination. Review the draft PR and decide when to release.

## Validation record

- A clean minified production build with Hugo Extended 0.155.3 completed with warnings treated as errors. At the foundation milestone the validator checked seven HTML files including the 404 page, six sitemap URLs, internal links and anchors, local assets, profile identity, discovery files, RSS, robots and the custom domain.
- Chromium exercised every main navigation link at six viewport widths between 320 and 1440 pixels. Search, keyboard focus, appearance persistence and core content with JavaScript disabled were checked. The public pages and example made only local HTTP requests during testing.
- The lab example returned 6.0 kWh for 2 kW over 3 h, updated to 12.0 kWh at 4 kW, handled zero and invalid input, and reset to defaults. Blocking the chart library or the model module left the static methodology readable. The normal browser run produced no console errors or failed requests.
- axe-core 4.10.3 reported zero violations for its WCAG 2 A/AA and 2.1 A/AA rules on the six public pages, the example and the open search dialog, tested in light desktop and dark mobile views.
- Temporary content outside the repository exercised Article, ScholarlyArticle, SoftwareSourceCode and ordinary project records. Tests checked multi-author metadata, exports, breadcrumbs and the exclusion of draft, future and expired entries, internal front matter and source comments.

## Research validation record

- The clean production build and offline validator checked 31 HTML files, 30 sitemap URLs and 23 publications. Checks covered unique identifiers, ordered credits, category and year order, static citations, selections and matching JSON-LD.
- At 320, 375 and 1366 pixels, Chromium checked the Research overview, complete bibliography and a publication detail with BibTeX expanded. Axe-core 4.10.3 returned zero violations under its WCAG 2 A/AA and 2.1 A/AA rules on these three pages in dark mobile and light desktop views.
- Chromium exercised first-author and selected filters, type, topic, year, multiple search terms, accented names, combined filters, reset, no results and copying by keyboard. With JavaScript disabled, all 23 works, their external title links, native citation disclosures and the six selected papers were accessible.
- A temporary content build exercised explicit references from an Insight, rejected missing and draft IDs, and confirmed that changing a selection updated the overview. The draft chapter was absent from the production bibliography, discovery feeds and sitemap.

## Search and AI discoverability

- [x] Audit the live essay and retired URLs. Connect authors, dates, source links, related work and reproducible model resources across HTML, structured data and text exports.
- [x] Extend offline validation with crawl paths, canonical consistency, author and date checks, research return links and model resources. Test release and unpublished examples outside the repository.
- [ ] After release approval, complete the [owner checklist and visibility checks](discoverability.md#owner-checklist).
