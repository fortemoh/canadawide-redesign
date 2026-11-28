# Canadawide — dark-mode website redesign concept

A homepage concept for the Canadawide Fruits website redesign: modern, dark-mode, mobile-first.
It's a design preview, not the production site.

## What's here

- `index.html`: the whole page (HTML, CSS and a little JavaScript, no build step)
- `assets/`: logo (original + brightened dark-mode variant), product cutouts, warehouse and Frescadel truck photos

## Run it locally

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Notes

- The page has `noindex` set so search engines don't confuse it with the live site.
- The account form, product filters, search and FR/EN switch are visual only.
- The sales-room "open now" badge is live and uses Montréal time.
- The fruit cutouts were made automatically from the existing white-background photos; final production should use a proper photo shoot on dark backgrounds.
