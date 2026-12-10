# Working on Zexergy

Zexergy is Yang Zhang’s independent professional knowledge hub for energy systems, mathematical optimisation and data science. Read [the specification](docs/redesign-specification.md) for intent and [the roadmap](docs/roadmap.md) for current work.

- Use the local terminal, Git and the existing authenticated `gh` CLI. Work on `redesign` or a topic branch based on it. Preserve unrelated edits and the `legacy-blog-2026` archive. Open draft PRs against `main`. Merging, production deployment and force-pushing require explicit owner approval.
- Build with Hugo Extended 0.155.3, the vendored Blowfish theme, Markdown, HTML, CSS and vanilla JavaScript. Keep overrides in `layouts/` and `assets/`. Keep generated files out of Git.
- Put public identity in `data/profile.yaml` and editorial pages under `content/`. Keep the five stable destinations About, Insights, Energy Lab, Research and Projects. Curate homepage entries deliberately.
- Write original, evergreen British English. Cite externally derived claims. Distinguish evidence, opinion and assumptions. Use owner-approved professional facts and public links. Start new work as drafts. Publish only with the owner’s approval.
- Use semantic HTML, clear headings, accessible colours, keyboard controls and responsive layouts in both appearances. Keep content readable without JavaScript.
- Document lab methods, units, defaults, precision and limitations in Markdown. Keep the model independent of controls and charts. Run experiments entirely in the browser and load the pinned Plotly bundle only on experiment pages.
- Keep each academic work in one Research publication record with a permanent ID, verified source and complete ordered credits. Document discrepancies in `docs/publications-verification.md`. Reference works from other pages by ID.
- Generate discovery feeds, search and JSON-LD from public content and explicit public fields. Keep stable canonical URLs and person identifiers. Keep credentials, private records, employer material and internal notes outside publishable sources.
- Preview with `hugo server`. Before delivery, run `hugo --gc --minify --cleanDestinationDir --panicOnWarning` and `python scripts/validate.py public`. Check navigation, mobile and desktop, both appearances, search and relevant lab controls in a browser. Review the diff, update implementation docs and record outstanding owner inputs.
