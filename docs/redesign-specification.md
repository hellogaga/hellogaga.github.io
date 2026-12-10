# Zexergy 2.0 — Professional Website Redesign

## 1. Project context

You are working on the redesign of my personal professional website, Zexergy.

- Website: [https://zexergy.com](https://zexergy.com)
- GitHub repository: [https://github.com/hellogaga/hellogaga.github.io](https://github.com/hellogaga/hellogaga.github.io)
- Owner: Yang Zhang, PhD
- Existing technology: Hugo, Blowfish theme, GitHub Pages and GitHub Actions.

The website is transitioning from a traditional personal blog into an independent professional knowledge hub.

The objective is to maximise my long-term professional brand value in the AI era by establishing an authoritative, publicly accessible and machine-readable representation of my identity, expertise, research, original insights, software and interactive engineering models.

The three fundamental design principles are:

**Human-first. AI-readable. Platform-independent.**

This website should remain independent of my current employer, job title and third-party social media platforms.

## 2. Repository access and development workflow

Use the local terminal and the existing GitHub CLI (`gh`) for all GitHub-related operations.

GitHub CLI authentication is already configured on the local machine. Do not request new credentials, create personal access tokens, use alternative GitHub connectors or modify the existing authentication configuration.

Use standard local `git` commands for version control and `gh` for GitHub operations.

Before making changes, inspect the repository and verify the environment using commands such as:

- `pwd`
- `git status`
- `git remote -v`
- `git branch -a`
- `gh auth status`
- `hugo version`

The following preparation has already been completed:

- The original website has been preserved in a branch named `legacy-blog-2026`.
- A development branch named `redesign` has been created.
- The previous blog, battery report and market analysis content directories have been removed from the redesign branch.

Verify the actual repository state before proceeding. Do not repeat completed operations unnecessarily.

Work on the `redesign` branch. Preserve any unrelated uncommitted changes.

Do not modify, delete or overwrite the legacy branch.

Do not merge into `main`, deploy to production or force-push without explicit approval.

## 3. Strategic positioning

The website is no longer a general-purpose personal blog.

It should position me as an independent professional with expertise at the intersection of:

- Integrated energy systems
- Energy system optimization
- Energy markets and flexibility
- District heating and sector coupling
- Data science and artificial intelligence
- Mathematical modeling and engineering
- Sustainable energy transitions

The website should communicate original thinking, technical capability and scientific credibility.

Avoid generic marketing language, exaggerated professional claims and unverified achievements.

Suggested branding:

- Brand name: Zexergy
- Website title: Yang Zhang — Zexergy
- Professional name: Yang Zhang, PhD
- Professional identity: Energy Specialist and Data Scientist
- Main tagline: Building smarter energy systems.
- Supporting description: Exploring the intersection of energy systems, mathematical optimization and data-driven decision-making.

The website should be written primarily in English, using British English conventions.

## 4. Technology requirements

Retain the existing technology stack unless there is a compelling technical reason not to.

- Hugo static site generator
- Blowfish theme
- GitHub Pages
- GitHub Actions
- Markdown-based content
- Vanilla JavaScript
- Plotly.js for interactive data visualisation

Do not introduce React, Next.js, Streamlit, a traditional backend, databases or unnecessary frontend frameworks.

All interactive applications must run directly in the visitor's browser.

Prefer minimal dependencies, portable content and maintainable code.

Use Hugo template overrides rather than directly modifying third-party theme source files whenever possible.

Inspect the installed Hugo and Blowfish versions before deciding how to implement configuration or template changes.

## 5. Information architecture

Establish the following primary website sections:

### Home — `/`

A curated professional landing page introducing my identity, expertise and featured work.

### About — `/about/`

The authoritative source of my professional identity.

Include appropriate structures for:

- Professional biography
- Areas of expertise
- Career experience
- Education
- Selected achievements
- Professional affiliations
- External professional profiles
- Contact information

Retain verified information from the existing About page, but rewrite it in a more professional and focused manner.

Do not invent missing career details, publication statistics, qualifications or profile identifiers.

### Insights — `/insights/`

Original professional perspectives, technical articles and analytical essays.

The content should focus on energy systems, markets, optimisation, flexibility, electrification, exergy, AI and related engineering topics.

This section is not intended for routine news aggregation or automatically generated daily reports.

### Energy Lab — `/lab/`

Interactive engineering experiments, educational models, calculators and scenario analysis.

This will be a flagship section of the website.

Applications will use vanilla JavaScript and Plotly.js.

Each experiment must have a permanent URL and accompanying documentation that remains readable without JavaScript.

### Research — `/research/`

Academic research, selected publications, research interests and scientific contributions.

Support structured publication records with fields such as title, authors, year, journal, DOI, abstract or summary, and publication URL.

Do not fabricate publication records.

### Projects — `/projects/`

Selected open-source software, engineering projects, mathematical models and technical case studies.

Each project should have a description, relevant technologies, status and source code or documentation links when available.

Only publicly shareable information should be included.

## 6. Navigation

The main navigation should contain:

- About
- Insights
- Energy Lab
- Research
- Projects

The website logo or brand name should link to the homepage.

Retain website search and light/dark mode functionality where supported.

Remove Blog, Battery, Market, Categories and Tags from the primary navigation.

Categories and tags may remain as internal content organisation mechanisms.

Contact information and external professional links should be accessible from the About page and footer.

## 7. Homepage design

Replace the existing background-image landing page and chronological recent-post feed with a curated professional homepage.

The visual hierarchy should be:

### Hero section

- Prominent professional name
- Professional identity and tagline
- Concise description of expertise
- Links to About and featured work
- Professional external profile links

### Featured work

A curated selection of important insights, interactive experiments, research or projects.

Do not automatically promote content solely because it is recently published.

Do not display broken links or pretend that unpublished projects already exist.

### Areas of expertise

Present a compact overview of:

- Integrated energy systems
- Energy markets and flexibility
- Mathematical optimisation
- Data science and AI

### Selected insights and projects

Show actual published content when available.

### Footer

Include copyright, professional links, RSS and a link to the AI-readable content index.

The homepage should establish a clear professional identity within the first few seconds of viewing.

## 8. Visual design principles

Create a clean, modern, understated scientific and professional aesthetic.

Avoid:

- Large decorative background images
- Excessive gradients
- Unnecessary animations
- Generic corporate marketing designs
- Overly complicated cards and dashboards
- Excessive visual clutter

Prefer:

- Strong typography
- Generous whitespace
- Clear visual hierarchy
- Subtle technical illustrations
- Accessible contrast
- Responsive layouts
- Consistent light and dark modes

Suggested colour palette:

- Deep navy: `#142B3A`
- Teal: `#287D78`
- Muted green: `#6B8E71`
- Light grey: `#D4DDE2`
- Off-white: `#F5F5F2`

Treat these colours as design guidance rather than rigid requirements. Adapt them appropriately for accessibility and theme compatibility.

The visual identity should communicate engineering, scientific credibility and independent thinking.

## 9. Interactive Energy Lab architecture

Establish a reusable architecture for browser-based interactive applications.

Use:

- Vanilla JavaScript for application logic.
- Plotly.js for interactive charts, Sankey diagrams and other engineering visualisations.
- JSON or CSV for model inputs and datasets.
- HTML and CSS for application interfaces.
- Hugo Markdown pages for methodology and documentation.

Separate mathematical models, application controls and visualisation logic where practical.

A suggested structure is:

```
content/lab/
static/experiments/
assets/js/
layouts/shortcodes/
```

Each experiment should support:

- Adjustable input parameters
- Clearly labelled units
- Dynamic visualisations
- Reset to default parameters
- Appropriate numerical precision
- Responsive design
- Documented assumptions
- Transparent mathematical calculations
- Graceful failure handling
- Static explanatory content for non-JavaScript clients

Load Plotly.js only on pages that require it. Prefer a pinned, versioned dependency and consider self-hosting it for long-term reproducibility.

The first planned experiments are:

1. Beyond Electrification — comparison of electrification and integrated local energy resources under grid capacity constraints.
2. The Quality of Energy — interactive exergy calculator.
3. Energy Flexibility and Storage — interactive dispatch and flexibility models.

For this redesign, establish the reusable infrastructure and documentation conventions. Do not invent detailed scientific models or publish placeholder experiments as completed work.

A minimal, clearly labelled development example may be created to validate the infrastructure.

## 10. AI-agent accessibility and machine-readable architecture

The website should serve as an authoritative source of professional knowledge for both humans and AI agents.

Do not rely exclusively on experimental AI-specific standards.

Prioritise conventional web accessibility, semantic HTML, stable URLs, accurate metadata, structured data and crawlability.

### Structured data

Implement appropriate Schema.org JSON-LD metadata, including:

- Person
- ProfilePage
- WebSite
- Article or BlogPosting
- ScholarlyArticle, where applicable
- SoftwareSourceCode, where applicable
- BreadcrumbList, where applicable

Use consistent identifiers to connect my professional identity across different pages.

Include verified external profile links using `sameAs`.

Do not invent ORCID, Google Scholar identifiers or other credentials.

### Machine-readable resources

Establish the following endpoints where appropriate:

- `/sitemap.xml`
- `/robots.txt`
- `/llms.txt`
- `/llms-full.txt`
- `/profile.json`
- `/publications.json`
- `/projects.json`
- `/lab/index.json`
- `/index.xml`

The `llms.txt` file should provide a concise, curated introduction to the website and links to authoritative content.

The `llms-full.txt` file should provide a consolidated Markdown representation of selected public professional content.

Treat these as supplementary discovery mechanisms, not guaranteed integrations with AI providers.

### Single source of truth

Do not manually maintain duplicate biographies, publication lists or project descriptions across multiple output formats.

Use Hugo content, front matter and structured data files as the canonical sources.

Consider a structure such as:

```
data/profile.yaml
data/publications.yaml
data/projects.yaml
```

Generate HTML, JSON and AI-readable outputs automatically from the same underlying sources.

Machine-readable outputs must exclude drafts, unpublished material, private information, secrets and internal development instructions.

### SEO and discoverability

Implement or verify:

- Descriptive HTML page titles
- Meta descriptions
- Canonical URLs
- Open Graph metadata
- Social sharing metadata
- Sitemap generation
- RSS generation
- Semantic HTML headings
- Accessible internal navigation
- Mobile responsiveness

Ensure important content remains available in the initial HTML without requiring JavaScript execution.

Do not create keyword-stuffed content or AI-generated filler for SEO purposes.

## 11. Content cleanup

The historical website is intentionally being retired.

Verify and remove obsolete content, scripts, layouts, assets and references where they are no longer required.

Inspect:

- `_posts/`
- Old battery and market report scripts
- Legacy shortcodes and templates
- Obsolete images and datasets
- Navigation references
- GitHub Actions workflows
- README documentation

Before deleting a resource, verify that it is not required by the new website, build process or deployment workflow.

The legacy branch is the historical backup. Do not restore old articles into the new public website.

Retain the existing custom domain and necessary deployment infrastructure.

Document any important retired URLs or potential broken backlinks.

## 12. Permanent coding agent instructions

Create an `AGENTS.md` file at the repository root.

This file must provide concise, actionable and permanent instructions for future coding agents.

Include:

- Website purpose and positioning
- Technology stack
- Repository structure
- Local terminal and GitHub CLI requirements
- Git branch and deployment safeguards
- Content conventions
- Design principles
- Interactive application architecture
- AI accessibility requirements
- Build and testing commands
- Security and privacy requirements
- Definition of done

Do not place temporary implementation tasks in `AGENTS.md`.

Avoid duplicating the complete redesign specification. Keep permanent instructions focused on decisions that should remain valid for future maintenance.

If useful, create a separate `docs/architecture.md` or `docs/design-system.md` for detailed technical and design documentation.

Update `README.md` to reflect the new website purpose, architecture, development workflow and publication process.

## 13. Editorial policy

Apply the following standards to future website content:

- Prioritise originality over quantity.
- Publish evergreen professional knowledge.
- Clearly distinguish facts, opinions, assumptions and illustrative examples.
- Include sources for externally derived claims.
- Make mathematical models reproducible where practical.
- Use explicit units, assumptions and limitations.
- Avoid confidential employer information.
- Avoid publishing personal information unnecessarily.
- Avoid generic AI-generated articles.
- Do not automatically publish content without the owner's approval.

The website should accumulate high-value intellectual assets over time.

## 14. Testing and quality assurance

Before considering the redesign complete:

1. Verify the repository state and development branch.
2. Inspect Hugo configuration compatibility.
3. Run a clean production build.
4. Run the website locally.
5. Check every main navigation link.
6. Verify desktop and mobile layouts.
7. Verify light and dark mode appearance.
8. Check for broken internal links and missing assets.
9. Verify the browser console for errors where possible.
10. Validate generated JSON and JSON-LD.
11. Verify that machine-readable endpoints contain only intended public content.
12. Verify sitemap, RSS and robots.txt.
13. Verify that interactive applications load only where required.
14. Review the Git diff for unintended changes.
15. Confirm that deployment settings and the custom domain remain intact.

Use the actual repository's build commands. A typical Hugo production build is:

`hugo --gc --minify`

Add lightweight automated validation where it provides lasting value without introducing excessive maintenance overhead.

Do not claim tests have passed unless they were actually executed successfully.

## 15. Expected deliverables

Complete the initial redesign infrastructure, including:

- Updated homepage
- New navigation
- Five professional content sections
- Updated branding and visual identity
- Cleaned legacy infrastructure
- Reusable interactive experiment architecture
- AI-readable and structured data architecture
- Root-level `AGENTS.md`
- Updated `README.md`
- Relevant architecture documentation
- Successful local build and validation

The website should have a professional foundation even if some sections initially contain limited content.

Do not fabricate articles, research publications, completed projects or achievements simply to populate empty sections.

## 16. Execution approach

Start by inspecting the repository, configuration, existing theme and current branch.

Then create a concise implementation plan and proceed with the work.

Make sensible implementation decisions independently when they do not conflict with the requirements.

Prefer simple and maintainable solutions over unnecessary complexity.

Commit changes in logical groups with descriptive commit messages.

Push the completed development work to the `redesign` branch and prepare a draft pull request targeting `main`.

Do not merge or deploy to production without explicit approval.

At the end, provide a report containing:

- Summary of implemented changes
- Files added, modified and removed
- Architecture and design decisions
- Build and validation results
- Local preview instructions
- Known limitations
- Information still required from me
- Link to the development branch and draft pull request
- Recommended next steps

The ultimate objective is to establish Zexergy as a durable, independent professional knowledge platform that can evolve alongside my career and remain accessible to humans and AI systems.
