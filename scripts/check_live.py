"""Read a public Zexergy page and its discovery signals without submitting anything."""

import argparse
import json
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

from validate import Page, SEARCH_BOTS, restriction

HOME = "https://zexergy.com/"


def fetch(url):
    with urlopen(url, timeout=15) as response:
        if response.status != 200 or response.url != url:
            raise SystemExit(f"Unexpected response for {url} — {response.status} at {response.url}")
        for header in response.headers.get_all("X-Robots-Tag", []):
            if restriction(header):
                raise SystemExit(f"Restrictive X-Robots-Tag at {url} — {header}")
        return response.read().decode("utf-8")


def inspect(path, compare):
    url = urljoin(HOME, path)
    if not url.startswith(HOME) or not url.endswith("/") or "?" in url or "#" in url:
        raise SystemExit("Use a canonical Zexergy page path ending in /")
    sitemap = HOME + "sitemap.xml"
    rules = RobotFileParser()
    rules.parse(fetch(HOME + "robots.txt").splitlines())
    if sitemap not in (rules.site_maps() or []):
        raise SystemExit("The live robots.txt does not advertise the sitemap")
    blocked = [bot for bot in SEARCH_BOTS if not rules.can_fetch(bot, url)]
    if blocked:
        raise SystemExit(f"robots.txt excludes {', '.join(blocked)}")
    entries = ElementTree.fromstring(fetch(sitemap)).findall("{*}url/{*}loc")
    if url not in {entry.text for entry in entries}:
        raise SystemExit("Page absent from the live sitemap. The requested page was not fetched.")
    page = Page(fetch(url))
    if page.canonical != url or page.metadata.get("og:url") != url:
        raise SystemExit(f"Check the canonical URL and Open Graph URL at {url}")
    if page.restrictions:
        raise SystemExit(f"Indexing or snippet restrictions at {url} — {page.restrictions}")
    if not page.main_text or page.headings != 1 or not page.graph:
        raise SystemExit("Missing static content, unique main heading or structured data")
    print(f"Live HTML, canonical, sitemap and robots checks passed for {url}")
    print(f"Main text length {len(page.main_text)} characters. Structured types " +
          ", ".join(node["@type"] for node in page.graph))
    if url not in {urljoin(HOME, row["url"]) for row in json.loads(fetch(HOME + "index.json"))}:
        raise SystemExit("Page missing from site search")
    if url != HOME:
        parent = urljoin(url, "../")
        if url not in {urljoin(parent, a) for a in Page(fetch(parent)).anchors}:
            raise SystemExit(f"No direct link from {parent}")
        print(f"Linked from {parent}")
    if any(n.get("@id") == url + "#work" for n in page.graph):
        feed = ElementTree.fromstring(fetch(HOME + "index.xml"))
        if url not in {link.text for link in feed.findall("channel/item/link")}:
            raise SystemExit("Work missing from the live RSS feed")
        print("Listed in RSS")
    changed = []
    for name in ("llms.txt", "llms-full.txt"):
        link = f"]({url})"
        present = link in fetch(HOME + name)
        print(f"{name} direct link {'present' if present else 'absent'}")
        if compare and present != (link in (compare / name).read_text(encoding="utf-8")):
            changed.append(name)
    if compare:
        local = Page((compare / urlsplit(url).path.lstrip("/") / "index.html").read_text(encoding="utf-8"))
        fields = ("main_text", "metadata", "graph", "anchors")
        changed.extend(key for key in fields if getattr(page, key) != getattr(local, key))
        if changed:
            raise SystemExit("Live page differs from local build in " + ", ".join(changed))
        print("Live main text, metadata, structured data and links match the local build.")
    print("External search indexing and citations remain unverified.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path", nargs="?", default="/insights/beyond-electrification/")
    parser.add_argument("--compare", type=Path, help="Local Hugo production directory")
    args = parser.parse_args()
    try:
        inspect(args.path, args.compare)
    except (OSError, ValueError, ElementTree.ParseError) as error:
        raise SystemExit(str(error)) from error
