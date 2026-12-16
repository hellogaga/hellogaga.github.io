# Search and AI discoverability review

16 December 2026 · Baseline `dec9f4d` on GitHub Pages · Changes evaluated locally

## What happened to Beyond Electrification?

The [essay](https://zexergy.com/insights/beyond-electrification/) was published on 11 December. On 16 December, a search for `site:zexergy.com "Beyond Electrification"` did not surface it. Broader searches surfaced an older “Yang’s Blog” description of [About](https://zexergy.com/about/) and, for a technical query, the [2018 paper](https://doi.org/10.1016/j.apenergy.2018.04.041). The live About page already used the new identity. These are observations from one search tool. Only the search engines can report their own index status.

The web reader initially failed to open the essay directly. Following the link from the [homepage](https://zexergy.com/) retrieved the full text and references. Independent HTTP requests returned 200 for the essay, homepage, About, Insights, robots file, sitemap, RSS and both text exports. HTTP, www and the GitHub Pages hostname converged on the HTTPS essay URL. The HTML contained the correct canonical, no indexing exclusion and no restrictive robots response header.

The evidence supports public access and technical eligibility. It cannot establish when a crawler visited, which canonical it selected or why the essay did not rank. Recrawl delay after the redesign is plausible. The old `/blog/`, `/battery/` and `/market/` returned genuine 404s. Keep these responses unless an equivalent replacement is confirmed. [Google explains how removed URLs leave its index](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes).

## Before and after

| Area | Baseline | Verified in the new build |
| --- | --- | --- |
| Crawling and indexing | Static HTML, canonical URLs, RSS, sitemap and open robots rules already worked. | All 33 public URLs remain reachable within three ordinary links of home. Validation now detects orphan pages, mismatched canonicals and crawler restrictions. |
| Subject and readability | The essay had headings and sources but a vague introduction. Two records shared a description. | The essay and experiments identify the technical question. All 33 descriptions are distinct. The essay’s argument and numerical models are unchanged. |
| Attribution | The essay referenced an author ID. The essay and labs lacked visible bylines and dates. | All three link Yang Zhang to About and show the publication date. Structured authors carry the same name, ID and profile URL. About links the existing academic profiles, research and bibliography. |
| Research and evidence | Ordered credits, DOI links, BibTeX and two companion links already existed. | The essay cites the local paper and mentions both experiments in JSON-LD. Two records now provide five return links in total. Reading lists remain distinct from citations in the prose. |
| Agent retrieval | The short index omitted the essay. The full export lost source URLs and reference numbering. | Direct dated links, numbered references, source and download URLs, author links and related publications survive in the text exports. |
| Energy Lab | Static equations, worked results, assumptions and limitations were readable without scripts. The catalogue linked inputs and reference cases. | Each catalogue entry also links the calculation, output labels and units, chart source, author and related work. To reproduce a case, pass `reference.json`’s `inputs` to the linked model’s `calculate` function and compare with `results`. |
| Future publishing | Hugo generated section lists and discovery feeds. Full text required an extra choice on every new essay. | Draft templates enable full text by default. Published links and publication IDs drive the relationships. No new service, runtime dependency or release job. |

The clean build passed checks on 34 HTML files including the 404, 33 sitemap entries and 23 publications. Seven model tests passed. Chrome checked navigation, search, author and research links, both appearances, and controls and resets at 320, 390 and 1440 pixels. Without JavaScript, the essay, references, equations and example results remained available. Temporary builds exercised another essay, software and ordinary projects, and excluded draft, future and expired entries from the discovery feeds.

## Priorities and evidence

1. **Keep the public HTML authoritative.** Clear subjects, linked bylines and visible dates improve attribution with little maintenance. Follow [Google’s article guidance](https://developers.google.com/search/docs/appearance/structured-data/article) and [guidance for generative search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). The text exports are optional reading aids. Their use by any particular service is unknown.
2. **Preserve crawler access.** The existing wildcard rule covers [OpenAI search](https://developers.openai.com/api/docs/bots), [Claude search](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) and [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers). [Google-Extended](https://developers.google.com/crawling/docs/google-extended) governs other uses including Gemini grounding separately from Google Search. No training preferences were changed. Robots permission alone cannot prove successful crawling.
3. **Measure before adding more infrastructure.** Keep the [existing sitemap](https://zexergy.com/sitemap.xml) and accurate modification dates as recommended by [Google](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) and [Bing](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/). Revisit IndexNow if verified reports show recurring discovery delays. It would add key management and post-deployment notifications. Questions about Nordic balancing markets need original analysis before they warrant new pages.

## Owner checklist

- [ ] Approve the site changes for release. No change to production occurs on the draft PR.
- [ ] Verify or confirm access in [Google Search Console](https://search.google.com/search-console/) and [Bing Webmaster Tools](https://www.bing.com/webmasters/). Submit or check the sitemap in both. Review Google’s generative search setting and any crawl errors.
- [ ] After deployment, inspect the homepage, About and the essay. Compare the live response, indexed copy, last crawl and selected canonical in [URL Inspection](https://support.google.com/webmasters/answer/9012289). Request a [recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) for stale pages. Check the essay with the [Rich Results Test](https://search.google.com/test/rich-results).
- [ ] Where appropriate, link the canonical site from verified professional and academic profiles. Review backlinks to retired URLs individually. Supply additional professional details only when approved for public use.

## Repeat after release

Run `python scripts/check_live.py /insights/beyond-electrification/ --compare public` from the revision that was deployed. The script reads public URLs only. It checks the sitemap, robots rules, [indexing and snippet directives](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), page, parent link, site search and RSS for individual works. It compares main text, metadata, structured data, page links and presence in both text exports. Omit `--compare public` for a standalone live check. A mismatch before deployment is expected.

Run the [normal checks](../README.md#build-and-validate). Record a baseline at deployment and repeat after two and four weeks. Log the date, service, country, query, returned URL, correct author, cited evidence and stale results. Use the same three queries each time.

- `site:zexergy.com "Beyond Electrification"`
- `"Zexergy" "Yang Zhang" electricity`
- `How can district heating reduce peak electricity grid capacity when using heat pumps?`

Separately give an assistant the essay URL and ask for the argument, date and cited research. Ask which experiment reports 26.7 MW of capacity released and whether that equals the 23.3 MW of expansion avoided. Record retrieval and attribution separately from unprompted discovery. Compare with Search Console impressions and indexed URLs, and [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) citations where available. Rankings and citations remain external outcomes.
