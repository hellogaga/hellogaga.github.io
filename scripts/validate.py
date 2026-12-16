"""Check a production Hugo build using only the Python standard library."""

import argparse
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

from validate_publications import validate_publications

SECTIONS = ("about", "insights", "lab", "research", "projects")
SEARCH_BOTS = ("Googlebot", "bingbot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot")


def restriction(directives):
    match = re.search(r"\b(?:noindex|none|nosnippet|max-snippet\s*:\s*0)\b", directives or "", re.I)
    return match.group() if match else None


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.ids = set()
        self.citations = []
        self.links = []
        self.anchors = set()
        self.author_link = None
        self.dates = []
        self.graph = []
        self.metadata = {}
        self.restrictions = []
        self.canonical = None
        self.headings = 0
        self.structured = False
        self.experiment = False
        self.in_main = False
        self.main_text = []
        self.feed(html)
        self.close()
        self.main_text = " ".join(" ".join(self.main_text).split())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "main":
            self.in_main = True
        if tag == "a" and attrs.get("href"):
            self.anchors.add(attrs["href"])
            if attrs.get("rel") == "author":
                self.author_link = attrs["href"]
        if tag == "time":
            self.dates.append(attrs.get("datetime"))
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "li" and "citation" in attrs.get("class", "").split():
            self.citations.append(attrs["id"])
        for attr in ("href", "src", "data-index", "data-model", "data-chart"):
            if attrs.get(attr):
                self.links.append(attrs[attr])
        if tag == "h1":
            self.headings += 1
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs["href"]
        if tag == "meta":
            key = attrs.get("name") or attrs.get("property") or ""
            self.metadata[key] = attrs.get("content")
            if key.lower() in ("robots", "googlebot", "bingbot"):
                rule = restriction(attrs.get("content"))
                if rule:
                    self.restrictions.append(f"{key} {rule}")
        if tag == "script":
            self.structured = attrs.get("type") == "application/ld+json"
        if "experiment" in attrs.get("class", "").split():
            self.experiment = True

    def handle_data(self, data):
        if self.in_main:
            self.main_text.append(data)
        if self.structured:
            self.graph.extend(json.loads(data)["@graph"])

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_main = False
        if tag == "script":
            self.structured = False


def validate(root):
    errors = []

    def check(condition, message):
        if not condition:
            errors.append(message)

    def read(name):
        return (root / name).read_text(encoding="utf-8")

    def read_json(name):
        return json.loads(read(name))

    # File paths on disk retain their case on Linux Pages hosting.
    files = {path.relative_to(root).as_posix() for path in root.rglob("*") if path.is_file()}
    pages = {name: Page(read(name)) for name in sorted(files) if name.endswith(".html")}
    home = pages["index.html"].canonical
    host = urlsplit(home)
    check(host.netloc == read("CNAME").strip(), "CNAME and canonical hostname differ")

    def verify_link(source, ref):
        url = urlsplit(urljoin(urljoin(home, source), ref))
        if url.scheme not in ("http", "https") or url.netloc != host.netloc:
            return
        path = unquote(url.path).removeprefix(host.path)
        target = path + "index.html" if not path or path.endswith("/") else path
        check(target in files, f"{source} links to missing {ref}")
        if url.fragment and target in pages:
            check(unquote(url.fragment) in pages[target].ids, f"{source} links to missing anchor {ref}")

    for name, page in pages.items():
        check(page.headings == 1, f"{name} needs one main heading")
        check(page.canonical, f"{name} needs a canonical URL")
        for key in ("description", "og:title", "og:description", "twitter:card"):
            check(page.metadata.get(key), f"{name} lacks {key}")
        for ref in page.links:
            verify_link(name, ref)
        if name != "404.html":
            check(page.graph, f"{name} lacks JSON-LD")
            check(page.main_text, f"{name} lacks static main content")
            check(not page.restrictions, f"{name} restricts indexing or snippets: {page.restrictions}")
        has_plotly = any("/plotly-" in link for link in page.links)
        check(has_plotly == page.experiment, f"{name} has incorrect Plotly loading")
        if page.experiment:
            check(not any("googletagmanager.com" in link for link in page.links), f"{name} loads analytics")

    for name in files:
        if name.endswith(".css"):
            for ref in re.findall(r"url\(\s*['\"]?([^)'\"]+)", read(name)):
                verify_link(name, ref)
        if name.endswith(".json"):
            read_json(name)

    sitemap = ElementTree.fromstring(read("sitemap.xml"))
    urls = {node.text for node in sitemap.findall("{*}url/{*}loc")}
    canonical = {urljoin(home, name.removesuffix("index.html")) for name in pages if name != "404.html"}
    check(canonical == urls, f"Sitemap and public HTML paths differ: {canonical ^ urls}")
    crawl = {}
    robots = RobotFileParser()
    robots.parse(read("robots.txt").splitlines())
    for name, page in pages.items():
        if name == "404.html":
            continue
        url = urljoin(home, name.removesuffix("index.html"))
        check(page.canonical == url == page.metadata.get("og:url"), f"{name} has conflicting canonical URLs")
        crawl[url] = {urljoin(url, link).split("#")[0] for link in page.anchors}
        for bot in SEARCH_BOTS:
            check(robots.can_fetch(bot, url), f"robots.txt blocks {bot} on {url}")
    # Follow real HTML anchors only. A feed or a search entry cannot hide an orphan.
    reached = set()
    pending = {home}
    while pending:
        url = pending.pop()
        reached.add(url)
        pending.update((crawl.get(url, set()) & urls) - reached)
    check(reached == urls, f"Unreachable from the homepage: {urls - reached}")
    for url in urls:
        verify_link("sitemap.xml", url)
    search_urls = {urljoin(home, row["url"]) for row in read_json("index.json")}
    check(search_urls == urls, "Search and sitemap disagree about the public pages")
    for section in SECTIONS:
        check(urljoin(home, section + "/") in urls, f"{section} is missing from discovery")
    check(home in urls, "Homepage is missing from sitemap")
    check("Sitemap: " + urljoin(home, "sitemap.xml") in read("robots.txt"), "robots.txt lacks sitemap")
    check("Allow: /" in read("robots.txt"), "Production robots.txt must allow crawling")
    feed = ElementTree.fromstring(read("index.xml"))
    check(feed.find("channel") is not None, "Missing RSS channel")
    feed_urls = set()
    for item in feed.findall("channel/item/link"):
        check(item.text in urls, f"Unlisted RSS entry {item.text}")
        feed_urls.add(item.text)

    profile = read_json("profile.json")
    about_types = {entry["@type"] for entry in pages["about/index.html"].graph}
    check({"ProfilePage", "Person", "WebSite", "BreadcrumbList"} <= about_types, "About schema is incomplete")
    about_person = next(entry for entry in pages["about/index.html"].graph if entry["@type"] == "Person")
    check(profile == {"@context": "https://schema.org", **about_person}, "Profile and About identity differ")
    short_index = read("llms.txt")
    for name, page in pages.items():
        if name.split("/")[0] not in ("insights", "lab", "projects") or not page.canonical:
            continue
        url = page.canonical
        work = next((node for node in page.graph if node.get("@id") == url + "#work"), None)
        if not work:
            check(any(node["@type"] == "CollectionPage" for node in page.graph), f"{name} lacks structured work metadata")
            continue
        author = work.get("author", {})
        check(all(author.get(key) == profile[key] for key in ("@id", "name", "url")) and
              urljoin(url, page.author_link or "") == profile["url"], f"{name} author does not match About")
        published = work.get("datePublished", "")
        check(published and published[:10] in page.dates, f"{name} needs a visible and structured publication date")
        check(url in feed_urls and f"]({url})" in short_index, f"{name} missing from RSS or llms.txt")
        if name.startswith("insights/"):
            check(work["@type"] == "Article" and page.metadata.get("article:published_time") == published,
                  f"{name} article metadata disagrees")
        for ref in work.get("citation", []) + work.get("mentions", []):
            verify_link(name, ref["@id"])
            target = ref["@id"].removesuffix("#work")
            check(target in urls and target in crawl.get(url, set()), f"{name} has an invisible or missing relation to {target}")
            if "/research/publications/" in target:
                check(url in crawl.get(target, set()), f"{target} lacks a return link to {url}")
    for name in ("publications.json", "projects.json", "lab/index.json"):
        records = read_json(name)
        check(isinstance(records, list), f"{name} must be a JSON array")
        for record in records:
            check(record.get("record_url", record["url"]) in urls, f"{name} contains an unlisted record")
            if name in ("lab/index.json", "projects.json"):
                links = crawl.get(record["url"], set())
                check(record.get("author_url") == profile["url"], f"{name} has an unknown author")
                for target in record.get("related_urls", []):
                    check(target in urls and target in links, f"{name} contains a missing relation")
            if name == "lab/index.json":
                for key in ("inputs_url", "reference_url", "display_url", "model_url", "chart_url"):
                    target = record.get(key)
                    check(target and target in links, f"{record['url']} lacks a linked {key}")
                    if target:
                        verify_link(name, target)
    publications = read_json("publications.json")
    validate_publications(publications, pages, profile, check)
    for name in ("llms.txt", "llms-full.txt"):
        for ref in re.findall(r"\]\(([^)]+)\)", read(name)):
            verify_link(name, ref)

    forbidden = ("lab/power-to-energy/", "_posts/", "docs/redesign-specification", "AGENTS.md")
    endpoints = ("profile.json", "publications.json", "projects.json", "lab/index.json", "index.json",
                 "sitemap.xml", "index.xml", "llms.txt", "llms-full.txt")
    for name in endpoints:
        check(all(value not in read(name) for value in forbidden), f"{name} includes development material")
    check(not any(name.startswith(("docs/", "examples/", "_posts/", "blog/", "market/", "battery/"))
                  or "power-to-energy/" in name for name in files), "Legacy or development files in build")
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Validated {len(pages)} HTML pages, {len(urls)} sitemap URLs, {len(publications)} publications, internal links, assets, JSON-LD and discovery feeds.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", nargs="?", type=Path, default=Path("public"))
    validate(parser.parse_args().directory)
