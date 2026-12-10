# Zexergy

Yang Zhang’s independent professional website brings together energy systems, mathematical optimisation and data science. The homepage, About, Insights, Energy Lab, Research and Projects are static Hugo pages. The custom domain is [zexergy.com](https://zexergy.com/).

## Local preview

Use Hugo **Extended 0.155.3**, the upper version supported by the vendored Blowfish 2.98.0. No npm install is required. With that Hugo release on your PATH, run the following from the repository root.

```sh
hugo version
hugo server
```

Open [the local homepage](http://localhost:1313/). Add `-D` when reviewing draft content. Use a second server to inspect the isolated Energy Lab example.

```sh
hugo server --environment lab-preview -D --port 1314
```

Open [the development example](http://localhost:1314/lab/power-to-energy/). Stop either server with Ctrl+C. Hugo Extended binaries are available from the [pinned Hugo release](https://github.com/gohugoio/hugo/releases/tag/v0.155.3).

## Build and validate

```sh
hugo --gc --minify --cleanDestinationDir --panicOnWarning
python scripts/validate.py public
```

The validator uses Python 3.9+ and its standard library. Run it against a production build. It checks generated pages, internal targets and fragments, asset references, JSON-LD, discovery endpoints, conditional Plotly loading and the custom domain. Test affected pages in a browser with a small viewport, keyboard navigation, both appearances and JavaScript disabled.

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

Start an entry with `hugo new content insights/my-topic/index.md`, `hugo new content research/paper-slug/index.md` or `hugo new content projects/project-slug/index.md`. Fill the draft with verified, publicly shareable material and obtain the owner’s approval before publishing. The [architecture guide](docs/architecture.md) describes the record fields, exports and Energy Lab contract.

## Review and release

Work locally with Git and the authenticated GitHub CLI. Push changes to the development branch and open a draft PR targeting `main`. Pull requests build and validate the site. Production deployment runs through GitHub Actions on `main` after an approved merge, or on an explicitly authorised manual run from `main`. The archive lives on `legacy-blog-2026`.

Future contributors should read [AGENTS.md](AGENTS.md), the [redesign specification](docs/redesign-specification.md) and the [implementation roadmap](docs/roadmap.md).
