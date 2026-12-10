"""Check the generated bibliography against the static HTML and structured data."""

import re
from urllib.parse import unquote, urlsplit


def validate_publications(records, pages, profile, check):
    kinds = ("journal", "book_chapter", "conference", "editorial", "thesis")
    ids = set()
    dois = set()
    by_url = {page.canonical: page for page in pages.values()}
    order = []
    for r in records:
        key = r["id"]
        check(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", key) and key not in ids, f"Invalid or duplicate publication ID {key}")
        ids.add(key)
        if r["type"] not in kinds:
            check(False, f"{key} has an unknown publication type")
            continue
        check(isinstance(r["year"], int) and 1000 <= r["year"] <= 9999, f"{key} needs a bibliographic year")
        order.append((kinds.index(r["type"]), -r["year"]))
        check(r["title"].strip() and r["venue"].strip(), f"{key} needs a title and venue")
        check(isinstance(r["topics"], list) and all(isinstance(t, str) and t.strip() for t in r["topics"]), f"{key} has invalid topics")
        check(isinstance(r["selected"], bool), f"{key} needs a selection flag")
        check(r["open_access"] is None or isinstance(r["open_access"], bool), f"{key} has invalid access status")
        role = r.get("contributor_role", "author")
        names = r["authors"]
        owner = r.get("owner_credit", profile["name"])
        check(names and all(isinstance(n, str) and n.strip() for n in names) and owner in names, f"{key} needs verified ordered credits")
        check(r["first_author"] is bool(names and role == "author" and names[0] == owner), f"{key} first-author mismatch")
        url = urlsplit(r["url"])
        check(url.scheme == "https" and url.netloc, f"{key} needs a canonical publication URL")
        if "doi" in r:
            doi = r["doi"]
            check(re.fullmatch(r"10\.\d{4,9}/\S+", doi) and doi.casefold() not in dois, f"Invalid or duplicate DOI {doi}")
            check(r["url"] == "https://doi.org/" + doi, f"{key} DOI and link differ")
            dois.add(doi.casefold())
        page = by_url.get(r["record_url"])
        check(page and any(unquote(link) == r["url"] for link in page.links), f"{key} lacks a local record linking to the source")
        if page:
            work = next((node for node in page.graph if node["@id"] == r["record_url"] + "#work"), {})
            people = work.get(role, [])
            credited = [owner if p.get("@id") == profile["@id"] else p["name"] for p in people]
            check(credited == names and any(p.get("@id") == profile["@id"] for p in people), f"{key} structured credits differ")
            check(work.get("name") == r["title"] and work.get("url") == r["url"], f"{key} structured title or URL differs")
    check(order == sorted(order), "Publication groups or years are out of order")

    for path, rows in (("research/index.html", [r for r in records if r["selected"]]),
                       ("research/publications/index.html", records)):
        page = pages[path]
        check(page.citations == [r["id"] for r in rows], f"{path} static citation IDs differ from the database")
        collection = next(node for node in page.graph if node["@type"] == "CollectionPage")
        listing = collection["mainEntity"]
        items = listing["itemListElement"]
        check(listing["numberOfItems"] == len(rows) and len(items) == len(rows), f"{path} count differs from the database")
        for position, (item, r) in enumerate(zip(items, rows), 1):
            check(item["position"] == position and item["item"]["@id"] == r["record_url"] + "#work",
                  f"{path} structured list is out of order at {position}")
