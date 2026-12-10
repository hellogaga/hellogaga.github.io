# Zexergy 2.0 roadmap

## Foundation

- [x] Inspect branches, Pages configuration, theme, content, templates and toolchain. The archive and main share the pre-redesign revision. Production uses the custom domain and the Pages workflow.
- [x] Align Hugo with the vendored theme and retire legacy generators, posts, assets and templates on the redesign branch.
- [x] Build the accessible homepage, navigation and five sections using verified profile data.
- [x] Generate structured records, feeds, identity metadata and curated text exports.
- [x] Build and exercise the browser-only experiment infrastructure with a draft development example.
- [x] Document authoring, review, publication and retired paths. Validate a clean build and test in a browser.
- [x] Push the development branch and open [draft PR #4](https://github.com/hellogaga/hellogaga.github.io/pull/4) against main for owner review.

## Owner content queue

- Review the public biography, existing contact address, education and profile links. Supply shareable career entries, achievements and affiliations as desired.
- Supply selected publication titles, ordered authors, year, venue, DOI or URL, and an approved summary. Confirm any additional profile identifiers.
- Supply public project descriptions, technologies, status and source or documentation links. Select the first original insight and featured entries.
- For Beyond Electrification, The Quality of Energy, and Energy Flexibility and Storage, supply or approve equations, datasets, units, ranges, limitations and validation cases before publication.
- Review historical backlinks and approve any redirects with a genuinely equivalent destination. Review the draft PR and decide when to release.

## Validation record

- A clean minified production build with Hugo Extended 0.155.3 completed with warnings treated as errors. The validator checked seven HTML files including the 404 page, six sitemap URLs, internal links and anchors, local assets, profile identity, discovery files, RSS, robots and the custom domain.
- Chromium exercised every main navigation link at six viewport widths between 320 and 1440 pixels. Search, keyboard focus, appearance persistence and core content with JavaScript disabled were checked. The public pages and example made only local HTTP requests during testing.
- The lab example returned 6.0 kWh for 2 kW over 3 h, updated to 12.0 kWh at 4 kW, handled zero and invalid input, and reset to defaults. Blocking the chart library or the model module left the static methodology readable. The normal browser run produced no console errors or failed requests.
- axe-core 4.10.3 reported zero violations for its WCAG 2 A/AA and 2.1 A/AA rules on the six public pages, the example and the open search dialog, tested in light desktop and dark mobile views.
- Temporary content outside the repository exercised Article, ScholarlyArticle, SoftwareSourceCode and ordinary project records. Tests checked multi-author metadata, exports, breadcrumbs and the exclusion of draft, future and expired entries, internal front matter and source comments.
