# port1

Portfolio site for Rahul Singh Ghanghas, systems and BI analyst. A dark "career report" design: a working mini report with an employer slicer, a before-and-after chart, a data lineage panel and the career drawn as a Gantt chart.

A single static page: `index.html`, `styles.css`, `script.js` and `favicon.svg`. No build step and no dependencies beyond two Google Fonts (Geist and Geist Mono).

## Preview locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Publish

Any static host works. On GitHub Pages: Settings → Pages → Deploy from branch → `main`, folder `/ (root)`. For a custom domain, add it under Pages and point the domain's DNS at GitHub Pages.

## Edit

- KPI tiles: each `.tile` lists the slicer values it belongs to in `data-org` (`all`, `dpie`, `fau`, `logit`). Tiles without `all` start `hidden`
- Gantt bars: `--s` is the start and `--w` the width, as a share of Jan 2022 to Dec 2026 (60 months)
- Colors and type are the variables at the top of `styles.css`
