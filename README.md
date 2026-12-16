# Clauder

Clauder is a search engine built in plain JavaScript. It runs entirely in the browser and has no server of its own. Each search goes straight to open sources:

- Wikipedia
- Openverse and Wikimedia Commons (images)
- Hacker News and Wikinews (news)
- Stack Overflow and GitHub (code)
- Open Library (books)
- Crossref (research)
- the pages on nqu97.github.io

It also has instant answers: calculator, units, currency, weather, the time in a city, word definitions and more.

The interface is in English by default; the **SV** button in the header switches to Swedish.

Clauder is a personal hobby project. It uses no cookies and no tracking.

Live: <https://lukihackwell.com/clauder/>

## Publish on GitHub Pages

The files are in the root of the `networkluki/clauder` repository.

1. In the repository, go to **Settings → Pages**.
2. Under *Build and deployment*, choose **Deploy from a branch**, branch **main** and folder **/ (root)**. Click **Save**.
3. After a minute or two the site is available at `https://lukihackwell.com/clauder/`.

### Add Clauder as a search engine in your browser (optional)

`opensearch.xml` points at `https://lukihackwell.com/clauder/`. If you host the site elsewhere, change the three URLs in that file.

## Settings: `config.js`

| Setting | What it does |
|---|---|
| `index`, `sites`, `base` | Where the **All** tab gets extra results from. Default: the pages on nqu97.github.io. Set `index: null` to turn it off. |
| `name` | The name shown on those results. |

## Shortcuts

Type `!code` before or after a search to go straight to another site, for example `!gh three.js` or `three.js !gh`.

| Code | Site |
|---|---|
| `!w` | Wikipedia |
| `!gh` | GitHub |
| `!so` | Stack Overflow |
| `!osm` | OpenStreetMap |
| `!yt` | YouTube |
| `!ddg` | DuckDuckGo |
| `!mdn` | MDN |
| `!ol` | Open Library |
| `!wt` | Wiktionary |
| `!npm` | npm |

## Tests

The engine (`engine.js`) is pure functions with no DOM and is tested with Node 18 or later:

```bash
node --test
```
