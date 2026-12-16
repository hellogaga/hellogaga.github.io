# Architecture and authoring

## Sources and rendering

Hugo Extended 0.155.3 builds the site without a package install or network requests. The site owns its page shell and visual system. Blowfish 2.98.0 supplies the appearance script, icons, Markdown render hooks and Fuse.js. Project templates take precedence over the vendored theme. The native search dialog requests its local index when opened. Text containers, colours and focus styles are in `assets/css/custom.css`. DM Sans is self-hosted with its SIL Open Font License. Hugo generates responsive WebP previews of the owner-supplied homepage infographic in `assets/images/integrated-energy-system.png`. The image links to the full-resolution original.

The original wordmarks and square Z artwork are stored in `assets/images/brand-originals/`. The header uses cropped 320 × 88 WebP wordmarks from `assets/images/` and displays them at 160 × 44. The favicon, Apple touch and web manifest icons, and the default social image are sized copies of the square Z in `static/`. Hugo only publishes the optimised files used by the site.

Edit identity fields in `data/profile.yaml`. The prior About page supplies the education periods and data analytics background. The contact address and professional links reflect the owner’s updates. The specification supplies the professional identity and positioning. Empty achievement and affiliation lists are omitted from the page. Store only approved public information in this file.

Section introductions live in `content/*/_index.md`. Add entries as leaf bundles with a permanent descriptive slug and an `index.md`. Put `description` in front matter and the longer argument, sources or methodology in Markdown. Use a descriptive title and real publication date for original writing. The home page resolves `featured` and optional `selected` paths from `content/_index.md`. Use `selected` for curated published insights and projects. Unknown and unpublished targets are omitted. Use `{{< companion "/lab/experiment-slug" "Experiment title" >}}` to link an essay and experiment that can be released independently. The shortcode renders the title as plain text when the destination is unavailable in the build.

## Records and discovery

| Source | Public fields and outputs |
| --- | --- |
| Public profile | About, homepage, footer, Person JSON-LD, `/profile.json` and selected text |
| `content/insights/<slug>/` | Title, description, date and body. Original essays receive Article JSON-LD. |
| `content/research/publications/<id>.md` | One reviewed work per file. The overview, catalogue, local record, BibTeX, JSON-LD and `/publications.json` share its publication fields. |
| `content/projects/<slug>/` | Title, description, `technologies`, `status`, optional `sourceURL` and `documentationURL`. Set `record: software` for SoftwareSourceCode or `record: project` for other case studies. Used by HTML and `/projects.json`. |
| `content/lab/<slug>/` | Published experiments supply a canonical page, author, publication date, related URLs and links to model resources in `/lab/index.json`. The public files and labels in `data/lab_resources.yaml` feed the page, catalogue and full text. |

Collection exports are JSON arrays. New public fields must be explicitly mapped through `layouts/partials/record.html`. Page metadata connects the WebSite, Person and canonical page identifiers. About owns the stable `/about/#person` identifier. Breadcrumbs reflect the page hierarchy. The RSS feed includes original entries across the four work sections.

`/robots.txt`, `/sitemap.xml` and `/index.xml` support ordinary crawlers and feed readers. `/llms.txt` links to the authoritative pages and feeds. `/llms-full.txt` combines the verified profile with visible prose from pages whose front matter sets `fullText: true`, followed by the public bibliography. `/index.json` serves site search. Discovery templates filter drafts, future and expired entries, including during draft previews. The Markdown export works from rendered prose to omit internal source comments. Keep private records and secrets outside the repository. Treat a preview built with `-D` as local.

### Publishing and attribution

For Insights, projects and experiments, check the question or conclusion in `description` and set `date` to the approved publication day. Only set `lastmod` for a substantive revision. The byline, structured data and text export use the same author and dates. Keep `fullText: true` for inclusion in the extended reading file. The short index, section list, search and RSS pick up new public entries automatically. Homepage selections remain editorial.

Link the relevant local publication record with Hugo `relref` when citing it in prose. Use `related_publications` below for further reading. The cached `work-links.html` partial resolves rendered links against public pages. It distinguishes links to papers in the text from companion pages and further reading, then supplies structured references, catalogue links and publication backlinks. Use the existing companion shortcode when either page could appear first. No additional SEO fields or separate abstracts are required.

For checks after release, see the [discoverability review](discoverability.md).

## Academic publications

Create a draft with `hugo new content --kind research research/publications/<id>.md`. Choose a permanent descriptive filename such as `zhang-2019-integrated-energy-system.md`. Hugo derives the citation ID from this name. The overview at `/research/` reuses PhD information and verified academic links from `data/profile.yaml`. The eight topic labels come from the Research section front matter.

| Front matter | Meaning |
| --- | --- |
| `record: publication`, `publication_type` | Use `journal`, `book_chapter`, `conference`, `editorial` or `thesis`. Hugo reserves `type` for template routing. |
| `title`, `authors`, `year`, `venue` | Official title, complete ordered names, final bibliographic year as an integer, and journal, proceedings, book or university. Existing records using `journal` as the venue are also supported. |
| `volume`, `issue`, `pages`, `article_number` | Include fields supported by the source. Quote identifiers with significant leading zeroes. Use an en dash in a page range. |
| `doi`, `publicationURL` | Store the bare DOI. For work without a DOI, supply a permanent official HTTPS URL. The export’s `url` points to the external work and `record_url` points to the local detail page. |
| `selected`, `topics` | Use a Boolean and an array of curated Research topics. The overview, available filters and counts derive from public records. |
| `open_access` | Set a Boolean only with evidence. Omit for unknown. The JSON export uses `null` for unknown. |
| `isbn`, `urn`, `publisher`, `description` | Optional verified identifiers, publisher and public summary. |
| `contributor_role`, `owner_credit`, `credit_note` | The default role is author. For an editorial, `editor` changes the byline, BibTeX and structured credit. A verified variant of the owner’s name can be mapped explicitly while retaining the original byline. Explain the evidence in the verification report. |

The `first_author` flag is calculated from the first name in the ordered credits and the contributor role. Record sorting uses group order from `data/publication_types.yaml`, then newest bibliographic year. The full bibliography and citation disclosures are static HTML. Vanilla JavaScript adds local filtering and clipboard copying. Search normalises accents and combines terms across title, credits, venue and topics. Individual publication pages and list items share a stable structured work identifier. A verified contribution links to the existing Person identifier at `/about/#person`.

Use `related_publications` in the front matter of an Insight, project or lab entry to cite specific work in editorial order.

```yaml
related_publications:
  - zhang-2019-integrated-energy-system
  - zhang-2018-energy-flexibility
```

The shared citation partial rejects unknown or unpublished IDs at build time. Before marking a record public, check the DOI deposit and version of record, reconcile discrepancies against institutional sources and append a dated note to the [verification report](publications-verification.md). Run the production validator after each change.

## Energy Lab

For a new experiment, copy `examples/power-to-energy/` into `content/lab/<permanent-slug>/`. Keep `draft: true` through scientific and editorial review. The development example itself is mounted only by `config/lab-preview/module.toml`.

1. Define the question, system boundary, assumptions, equations, units, limitations, sources and a reproducible reference calculation in Markdown. Add `{{< experiment >}}` near the top of the page, after the introduction.
2. Describe numeric controls in `inputs.json` using `name`, `label`, `unit`, `min`, `max`, `step` and `default`. The shortcode pairs labelled sliders with numeric entry for experiments with structured reference results.
3. Export `calculate(values)` and `describe(result)` from `model.js`. Keep calculation separate from the DOM and plotting. Preserve calculation precision and round only for display. Throw a `RangeError` with a clear message when inputs violate the scientific domain.
4. Export `figures(result, theme)` from `chart.js`. Each figure has a title, an explanatory note and Plotly `data` and `layout` objects. Figures marked `supplementary` appear after the results. Label axes, units and hover values. The shared module resets defaults, responds to appearance changes and downloads the current scenario as local JSON. The original demonstration still uses a single `figure` export.
5. Map result fields to labels, units and table rows in `display.json`. Generate `reference.json` from the default inputs with `node scripts/test-energy-lab.mjs --update-reference`. The test suite checks the committed reference output against the model. The same results table renders the default case in Hugo and updates in the browser. The source and JSON data are linked from each experiment.

The full Plotly.js 2.35.3 distribution supports bar charts, scatter plots and Sankey diagrams. Hugo emits the fingerprinted library, notices and shared module only for pages using the experiment shortcode. The package comes from `plotly.js-dist-min@2.35.3` on npm. Its MIT licence and bundled notices are in `assets/vendor/`. Experiment pages omit analytics and use local assets. Published experiments appear in the Energy Lab list and catalogue, search, sitemap, RSS and AI indexes. Drafts appear in the local catalogue page with `hugo server -D` and are excluded from public discovery outputs. Use owner-approved publication dates when releasing them.

The Beyond Electrification model compares planned thermal supply and required electrical capacity separately. Each Sankey shows source heat and electrical work entering the heat pump and indicates any grid shortfall. Not All Kilowatt-hours Are Equal uses the constant-temperature heat-transfer exergy formula. Both experiment pages describe their boundaries and limits alongside the reference cases.

## Retired addresses

The historical Hugo sections `/blog/`, `/battery/`, `/market/` and their article, daily-report and feed URLs have been retired on the redesign branch. Taxonomy archives such as `/categories/` and `/tags/`, older date-based Jekyll post paths and legacy `/images/` attachments may have external backlinks. The original source is available on [legacy-blog-2026](https://github.com/hellogaga/hellogaga.github.io/tree/legacy-blog-2026). The new 404 page provides navigation. Add a Hugo alias only when the owner identifies an equivalent replacement. The root domain and `/about/` keep their established addresses.
