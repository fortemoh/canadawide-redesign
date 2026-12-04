#!/usr/bin/env python3
"""Assemble the static pages from src/ (shared head, nav, footer + one body per page).

Run from the repo root:  python3 build.py
The generated *.html files at the root are what GitHub Pages serves; edit src/, not them.
"""
import hashlib
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"

PAGES = [
    # file, nav key, title, description, body, extra scripts
    ("index.html", "home", "Canadawide Fruits — A world of produce, expertly handled | Montréal",
     "Family-owned wholesaler, importer, distributor and packer of fresh conventional and organic fruits and vegetables in Montréal since 1983.",
     "home.html", []),
    ("products.html", "products", "Exotic Produce Guide — Canadawide Fruits",
     "Storage temperatures, buying tips and serving ideas for exotic fruits and vegetables, plus the communities and celebrations they're loved for.",
     "products.html", ["assets/guide.js"]),
    ("frescadel.html", "frescadel", "Frescadel packaging & private label — Canadawide Fruits",
     "Frescadel, a division of Canadawide Fruits, packs top-quality conventional and organic fruits and vegetables in eco-friendly packaging, and creates private-label lines for retailers.",
     "frescadel.html", []),
    ("food-safety.html", "food-safety", "Food safety, certification & sustainability — Canadawide Fruits",
     "CanadaGAP, CFIA and Ecocert certified, EcoVadis committed, and 0% of our organic matter goes to landfill.",
     "food-safety.html", []),
    ("about.html", "about", "About us — Canadawide Fruits, family-owned since 1983",
     "The Pitsikoulis family founded Canadawide Fruits in 1983. Our story, mission, values and the causes we support.",
     "about.html", []),
    ("team.html", "team", "Our team — Canadawide Fruits",
     "Find the right person at Canadawide Fruits: sales, purchasing, logistics, accounting and operations, with direct phone extensions.",
     "team.html", ["assets/directory.js"]),
    ("contact.html", "contact", "Contact us — Canadawide Fruits",
     "Head office, sales room and warehouse hours, and a contact form.",
     "contact.html", []),
]

HEAD = """<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<!-- Design concept preview: keep it out of search results so it never competes with the live site -->
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0d241b">
<script>
  document.documentElement.classList.add('js');
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="icon" href="assets/c-mark.svg?v=official" type="image/svg+xml">
<link rel="stylesheet" href="assets/site.css">
</head>
<body data-page="{key}">
"""


def part(name):
    return (SRC / "partials" / name).read_text()


def versioned(path):
    """Append a short content hash so browsers never pair a new page with a cached old CSS/JS file
    (GitHub Pages lets browsers cache every file for 10 minutes)."""
    digest = hashlib.sha1((ROOT / path).read_bytes()).hexdigest()[:8]
    return f"{path}?v={digest}"


def build():
    sprite, nav, footer, cta = part("sprite.html"), part("nav.html"), part("footer.html"), part("cta.html")
    head = HEAD.replace('href="assets/site.css"', f'href="{versioned("assets/site.css")}"')
    for fname, key, title, desc, body, scripts in PAGES:
        if not (SRC / "pages" / body).exists():
            print("skip", fname, "(no src/pages/" + body + ")")
            continue
        page_nav = nav.replace(f'data-page="{key}"', f'data-page="{key}" aria-current="page"')
        # on the contact page itself, the closing banner's "Contact us" jumps to the form on the same page
        page_cta = cta.replace('href="contact.html">Contact us', 'href="#account">Send a message') if key == "contact" else cta
        content = (SRC / "pages" / body).read_text().replace("<!--#include cta-->", page_cta)
        tags = "".join(f'<script src="{versioned(s)}"></script>\n' for s in scripts + ["assets/site.js"])
        html = (head.format(title=title, desc=desc, key=key) + "\n" + sprite + "\n" + page_nav + "\n" + content
                + "\n" + footer + "\n" + tags + '</body>\n</html>\n')
        (ROOT / fname).write_text(html)
        print("built", fname)


if __name__ == "__main__":
    build()
