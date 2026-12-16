# Working on Zexergy

Zexergy is Yang Zhang’s independent professional knowledge hub for energy systems, mathematical optimisation and data science. Read [the specification](docs/redesign-specification.md) for intent and [the roadmap](docs/roadmap.md) for current work.

- Use the local terminal, Git and the existing authenticated `gh` CLI. Work on `redesign` or a topic branch based on it. Preserve unrelated edits and the `legacy-blog-2026` archive. Open draft PRs against `main`. Merging, production deployment and force-pushing require explicit owner approval.
- Build with Hugo Extended 0.155.3, the vendored Blowfish theme, Markdown, HTML, CSS and vanilla JavaScript. Keep overrides in `layouts/` and `assets/`. Keep generated files out of Git.
- Put public identity in `data/profile.yaml` and editorial pages under `content/`. Keep the five stable destinations About, Insights, Energy Lab, Research and Projects. Curate homepage entries deliberately.
- Write original, evergreen British English. Cite externally derived claims. Distinguish evidence, opinion and assumptions. Use owner-approved professional facts and public links. Start new work as drafts. Publish only with the owner’s approval.
- Use semantic HTML, clear headings, accessible colours, keyboard controls and responsive layouts in both appearances. Keep content readable without JavaScript.
- Document lab methods, units, defaults, precision and limitations in Markdown. Keep the model independent of controls and charts. Run experiments entirely in the browser and load the pinned Plotly bundle only on experiment pages.
- Keep each academic work in one Research publication record with a permanent ID, verified source and complete ordered credits. Document discrepancies in `docs/publications-verification.md`. Reference works from other pages by ID.
- Keep credentials, private records, employer material and internal notes outside publishable sources.

## Search and AI discoverability

Treat discoverability and accurate attribution as acceptance criteria for every change to public content, templates, navigation or publishing. Follow the [authoring guidance](docs/architecture.md#publishing-and-attribution) and [discoverability checks](docs/discoverability.md).

- Give each page a specific title and description that explain its subject or contribution. Write for readers, avoid keyword stuffing and preserve the author’s technical conclusions.
- Keep every public page reachable from the homepage through ordinary HTML links. Preserve canonical URLs, crawler access and snippet eligibility. Link relevant Insights, Energy Lab experiments, Research records and Projects in context.
- Show authorship, publication dates and sources on each published work. Keep JSON-LD consistent with visible credits and dates. Use `data/profile.yaml` and the stable `/about/#person` identifier for Yang Zhang. Set `lastmod` only for substantive revisions.
- Keep the argument, evidence, methods and limitations readable without JavaScript. For experiments, expose a worked example, inputs, units, reference results and model source.
- Use shared Hugo templates so new work automatically appears in the appropriate search index, sitemap, RSS, JSON-LD, catalogues and AI reading files. Generate these from public content and explicit public fields. Preserve source links and attribution in text exports. Exclude drafts, future and expired entries from public discovery outputs, including during local previews.
- Verify affected pages and discovery outputs in the production build. Distinguish technical readiness from observed indexing, rankings and AI citations. Report external outcomes only when verified.

## Delivery checks

- Preview with `hugo server`. Check navigation, mobile and desktop, both appearances, search and relevant lab controls in a browser.
- Before delivery, run `hugo --gc --minify --cleanDestinationDir --panicOnWarning` and `python scripts/validate.py public`.
- Review the diff, update implementation docs and record outstanding owner inputs.
