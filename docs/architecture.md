# Architecture and authoring

## Sources and rendering

Hugo Extended 0.155.3 builds the site without a package install or network requests. The site owns its page shell and visual system. Blowfish 2.98.0 supplies the appearance script, icons, Markdown render hooks and Fuse.js. Project templates take precedence over the vendored theme. The native search dialog requests its local index when opened. Text containers, colours and focus styles are in `assets/css/custom.css`. DM Sans is self-hosted with its SIL Open Font License. Hugo generates responsive WebP previews of the owner-supplied homepage infographic in `assets/images/integrated-energy-system.png`. The image links to the full-resolution original.

Edit identity fields in `data/profile.yaml`. The prior About page supplies the education periods and data analytics background. The contact address and professional links reflect the owner’s updates. The specification supplies the professional identity and positioning. Empty achievement and affiliation lists are omitted from the page. Store only approved public information in this file.

Section introductions live in `content/*/_index.md`. Add entries as leaf bundles with a permanent descriptive slug and an `index.md`. Put `description` in front matter and the longer argument, sources or methodology in Markdown. Use a descriptive title and real publication date for original writing. The home page resolves `featured` and optional `selected` paths from `content/_index.md`. Use `selected` for curated published insights and projects. Unknown and unpublished targets are omitted.

## Records and discovery

| Source | Public fields and outputs |
| --- | --- |
| Public profile | About, homepage, footer, Person JSON-LD, `/profile.json` and selected text |
| `content/insights/<slug>/` | Title, description, date and body. Original essays receive Article JSON-LD. |
| `content/research/<slug>/` with `record: publication` | Title, ordered `authors`, numeric `year`, `journal` or venue, bare `doi`, `publicationURL`, and `description` as the abstract or summary. Used by HTML, ScholarlyArticle and `/publications.json`. |
| `content/projects/<slug>/` | Title, description, `technologies`, `status`, optional `sourceURL` and `documentationURL`. Set `record: software` for SoftwareSourceCode or `record: project` for other case studies. Used by HTML and `/projects.json`. |
| `content/lab/<slug>/` | Published experiments supply title, description and URL to `/lab/index.json`. The methodology and controls share a stable page. |

The collections start as JSON arrays and may be empty. New public fields must be explicitly mapped through `layouts/partials/record.html`. Page metadata connects the WebSite, Person and canonical page identifiers. About owns the stable `/about/#person` identifier. Breadcrumbs reflect the page hierarchy. The RSS feed includes original entries across the four work sections.

`/robots.txt`, `/sitemap.xml` and `/index.xml` support ordinary crawlers and feed readers. `/llms.txt` links to the authoritative pages and feeds. `/llms-full.txt` combines the verified profile with visible prose from pages whose front matter sets `fullText: true`. `/index.json` serves site search. Discovery templates filter drafts, future and expired entries, including during draft previews. The Markdown export works from rendered prose to omit internal source comments. Keep private records and secrets outside the repository. Treat a preview built with `-D` as local.

## Energy Lab

For a new experiment, copy `examples/power-to-energy/` into `content/lab/<permanent-slug>/`. Keep `draft: true` through scientific and editorial review. The development example itself is mounted only by `config/lab-preview/module.toml`.

1. Define the question, system boundary, assumptions, equations, units, limitations, sources and at least one reproducible reference calculation in Markdown. Add `{{< experiment >}}` beneath the explanation.
2. Describe numeric controls in `inputs.json` using `name`, `label`, `unit`, `min`, `max`, `step` and `default`. The shortcode renders their accessible labels and ranges. Extend the interface for a new input type when a real model requires it.
3. Export `calculate(values)` and `describe(result)` from `model.js`. Keep calculation separate from DOM and plotting. Select precision appropriate to the inputs and document any rounding.
4. Export `figure(result, theme)` from `chart.js`. Return Plotly `data` and `layout` objects. Label axes, units and hover values. Use the supplied grid and accent colours. The shared controller updates the result, resets defaults, responds to appearance changes and reports invalid or unavailable results.
5. Keep public input datasets beside the model as JSON or CSV. For a dataset-backed calculation, load and validate the data before enabling its controls. Check the worked case, limits and failure behaviour before requesting approval.

The full Plotly.js 2.35.3 distribution supports scatter plots and Sankey diagrams. Hugo emits the fingerprinted library, notices and shared module only for pages using the experiment shortcode. The package comes from `plotly.js-dist-min@2.35.3` on npm. Its MIT licence and bundled notices are in `assets/vendor/`. Test a dependency upgrade in the example, including browser requests with networking restricted to localhost. The example uses an illustrative constant load. The three proposed research models await approved scientific inputs.

## Retired addresses

The historical Hugo sections `/blog/`, `/battery/`, `/market/` and their article, daily-report and feed URLs have been retired on the redesign branch. Taxonomy archives such as `/categories/` and `/tags/`, older date-based Jekyll post paths and legacy `/images/` attachments may have external backlinks. The original source is available on [legacy-blog-2026](https://github.com/hellogaga/hellogaga.github.io/tree/legacy-blog-2026). The new 404 page provides navigation. Add a Hugo alias only when the owner identifies an equivalent replacement. The root domain and `/about/` keep their established addresses.
