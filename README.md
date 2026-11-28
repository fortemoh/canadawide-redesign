# Canadawide — website redesign concept (v6)

A colourful, playful concept for the Canadawide Fruits website: produce colours (banana, lime, dragon fruit, sky),
a video hero, colour cards, a scroll-driven warehouse reveal and a live sales-room status card. This version tones
the previous colourful design down: Bricolage Grotesque headlines at moderate sizes instead of the rounded bubble font,
gentler tilts and corners, and a hero headline merged with the Montréal description. Light mode by default, with a dark mode toggle.

It's a design preview, not the production site.

## Pages

| Page | What's on it |
| --- | --- |
| `index.html` | Home: video hero, intro, warehouse reveal, expertise cards, product ranges, Frescadel, food safety, sales room + FAQ |
| `products.html` | Exotic Produce Guide: 20 products with storage temperature, buying tips, nutrition and serving ideas; filters by type and community; upcoming celebrations calendar |
| `frescadel.html` | Frescadel packaging division: brands, eco-responsible packaging, private-label process |
| `food-safety.html` | Certificates (links to the official PDFs), quality process, zero-landfill loop, EcoVadis, Bill S-211 report |
| `about.html` | Story timeline, mission / values / vision, leadership, causes we support |
| `contact.html` | Head office, sales room (live open/closed status) and warehouse, account request form, searchable team directory |

## How it's built

There's no framework. Each page is plain HTML generated from `src/`:

- `src/partials/` holds the shared head pieces, nav, footer and closing call-to-action
- `src/pages/` holds the body of each page
- `assets/site.css` and `assets/site.js` are shared by every page; `assets/guide.js` and `assets/directory.js` hold the guide and team data

After editing anything in `src/`, rebuild the pages:

```bash
python3 build.py
```

Then commit the regenerated `*.html` files along with your changes. The build stamps CSS/JS links with a content hash (`site.css?v=…`) so visitors never get a new page with a stale cached stylesheet.

## Content sources

Product guide entries come from lexiquecanadawide.com; team, certificates, Frescadel and charity content from canadawidefruits.com.
The team directory lists office extensions only; mobile numbers are intentionally left out.

## Hero video

The hero plays the aerial video from the current canadawidefruits.com homepage, streamed from that site's video host.
To host it here instead, add the file to `assets/` and point the `<source>` in `src/pages/home.html` at it, then rebuild.

## Run it locally

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Notes

- Every page has `noindex` set so search engines don't confuse it with the live site.
- The account form, newsletter field and FR link are visual only.
