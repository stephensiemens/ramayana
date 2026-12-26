# Devī Māhātmya (stephensiemens.com/devimahatmya)

> **Moved (25 December 2026).** The Devī Māhātmya page now has its own repository,
> [stephensiemens/devimahatmya](https://github.com/stephensiemens/devimahatmya), and runs on the shared reading program
> [stephensiemens/sanskrit-reader](https://github.com/stephensiemens/sanskrit-reader). This folder is kept as it was on
> 25 December (program v1, the start page) because earlier releases were fetched from it; the files of v2–v5 are on the
> branch `devimahatmya-v2`, and all of them are in the new repository's `site/` folder.


The same relay as for the Rāmāyaṇa page: `devimahatmya/site/` holds the files that are live in the WordPress Media Library
(`/wp-content/uploads/2026/12/`), so that they can be fetched from `raw.githubusercontent.com` and uploaded from a browser tab.

- `site/dm-app-v1.txt` — the page's program (one English header line, then the program, base64-encoded). v1, 25 December 2026: the start page only.
- `src/dm_app.js` — its source. `src/page_content_devimahatmya.html` — the content of the WordPress page (the loader).
- `src/build_dm.sh N` writes `dm-app-vN.txt` from `dm_app.js`. `src/dm_release_helpers.js` — the helpers for publishing (WordPress page 424; Media id of v1: 423).
