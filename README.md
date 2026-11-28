# Canadawide — website redesign concept (v2)

A homepage concept for the Canadawide Fruits website redesign, inspired by the playful, colour-blocked style of
greype-france.com and gen-v.com: chunky rounded headlines, tilted highlight labels, a video hero in a rounded frame,
stacked colour cards, organic photo shapes and a scroll-driven photo reveal. Light (cream) mode by default, with a dark mode toggle.

It's a design preview, not the production site.

## What's here

- `index.html`: the whole page (HTML, CSS and a little JavaScript, no build step)
- `assets/`: logo (original + brightened dark-mode variant), product cutouts, warehouse and Frescadel truck photos, hero video poster

## Hero video

The hero plays the aerial video from the current canadawidefruits.com homepage, streamed from that site's video host.
To host it here instead, add the file as `assets/hero.mp4`; the page will use it automatically.

## Run it locally

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Notes

- The page has `noindex` set so search engines don't confuse it with the live site.
- The FR link, newsletter field and certificate links are visual only.
- The sales-room "open now" status is live and uses Montréal time.
