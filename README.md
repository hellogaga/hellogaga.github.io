# Zexergy

Yang Zhang’s independent professional website brings together energy systems, mathematical optimisation and data science. The homepage, About, Insights, Energy Lab, Research and Projects are static Hugo pages. The custom domain is [zexergy.com](https://zexergy.com/).

## Local preview

Use Hugo **Extended 0.155.3**, the upper version supported by the vendored Blowfish 2.98.0. No npm install is required. With that Hugo release on your PATH, run the following from the repository root.

```sh
hugo version
hugo server
```

Open the [local homepage](http://localhost:1313/), [Research overview](http://localhost:1313/research/) or [complete bibliography](http://localhost:1313/research/publications/). Add `-D` when reviewing draft content. Use a second server to inspect the isolated Energy Lab example.

With `hugo server -D`, open [Beyond Electrification](http://localhost:1313/lab/beyond-electrification/) or [Not All Kilowatt-hours Are Equal](http://localhost:1313/lab/energy-and-exergy/).

```sh
hugo server --environment lab-preview -D --port 1314
```

Open [the development example](http://localhost:1314/lab/power-to-energy/). Stop either server with Ctrl+C. Hugo Extended binaries are available from the [pinned Hugo release](https://github.com/gohugoio/hugo/releases/tag/v0.155.3).

## Build and validate

```sh
hugo --gc --minify --cleanDestinationDir --panicOnWarning
python scripts/validate.py public
node --test scripts/test-energy-lab.mjs
```

The validator uses Python 3.9+ and its standard library. Run it against a production build. It checks generated pages, internal targets and fragments, assets, JSON-LD, discovery endpoints, conditional Plotly loading and the custom domain. Bibliography checks cover unique DOIs, citation IDs, ordered credits, selected records and agreement between static HTML, JSON and JSON-LD. The Energy Lab tests use Node.js 20 or later and cover the balances, chart data and committed reference results. Test affected pages in a browser with a small viewport, keyboard navigation, both appearances and JavaScript disabled.

## Editing the site

| Location | Edit here for |
| --- | --- |
| `data/profile.yaml` | Public identity, biography, expertise, education, contact and profiles |
| `content/_index.md` | Ordered homepage selections |
| `content/{about,insights,lab,research,projects}/` | Section introductions, original writing, publications, project records and experiments |
| `archetypes/` | Draft front matter for new entries |
| `layouts/`, `assets/`, `static/` | Hugo overrides, local styles, browser code, fonts, icons and the Pages CNAME |
| `examples/power-to-energy/` | Draft-only reference experiment, mounted by the lab preview configuration |
| `themes/blowfish/` | Vendored theme, including the appearance switcher, icons, Markdown hooks and Fuse search library |

Start an entry with `hugo new content insights/my-topic/index.md`, `hugo new content --kind research research/publications/paper-slug.md` or `hugo new content projects/project-slug/index.md`. Fill the draft with verified, publicly shareable material and obtain the owner’s approval before publishing. The [architecture guide](docs/architecture.md) describes publication fields, explicit related citations, exports and the Energy Lab contract. The [verification report](docs/publications-verification.md) records bibliographic sources and pending authorship.

## Review and release

The [discoverability review and owner checklist](docs/discoverability.md) cover search verification, stale results and repeatable retrieval tests. The production validator follows ordinary HTML links from home and checks author, date, canonical URL, crawler access and experiment resources across outputs.

Run `python scripts/check_live.py` to check the published essay over HTTPS. After an approved deployment, use `python scripts/check_live.py /insights/beyond-electrification/ --compare public` to compare with the production build. Substitute another published page path as required. This optional network check runs separately from CI.

Work locally with Git and the authenticated GitHub CLI. Push changes to the development branch and open a draft PR targeting `main`. Pull requests build and validate the site. Production deployment runs through GitHub Actions on `main` after an approved merge, or on an explicitly authorised manual run from `main`. The archive lives on `legacy-blog-2026`.

Google Analytics 4 uses the measurement ID in `config/production/hugo.toml`. Production pages outside the interactive experiments use the Blowfish tag. Use the default `hugo server` preview to browse locally without recording analytics. After an approved deployment, visit Zexergy and check the GA4 Realtime report for activity.

Future contributors should read [AGENTS.md](AGENTS.md), the [redesign specification](docs/redesign-specification.md) and the [implementation roadmap](docs/roadmap.md).
