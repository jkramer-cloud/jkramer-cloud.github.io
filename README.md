# PlayForge Catalog — Batches 3–4 (v32.14)

## Installation
Extract this ZIP. In `jkramer-cloud/jkramer-cloud.github.io`, replace exactly two website files:
- `activities.json` at the repository root
- `assets/blades-v2/blades.js` at the existing path

No need to reinstall v32.13 first; this package is cumulative. Do not upload the audit/test JSON or this README unless you want documentation in the repository. No homepage, Living World, artwork, startup, or individual application files are changed. Once GitHub Pages deploys, hard refresh (Ctrl+Shift+R) or test a private tab; the existing script query string is unchanged and may be cached. Confirm the blade footer says CATALOG 32.14. If the live catalog or controller has changed since v32.13, merge before replacing.

## Features
- Department shelves contain their full available collection rather than a ten-card cap. Home shelves retain a lightweight ten-card preview, with an explicit total and a Show all control that reveals every card.
- Classic Board Games and Card & Tabletop Games start in grid view. Chess and Checkers are first in the former, Solitaire first in the latter. Other department shelves start in scroll view, with a grid toggle. Toggles are remembered for the current page session (including favorites rerenders).
- Department library bar displays available/planned totals and opens full catalogs. Arcade additionally opens all 39 games directly (40 available items including Bracket Forge). Back to shelves button returns from collection and catalog views.
- All 109 entries and existing cross-listings are preserved. 232 additional keywords across 64 available apps. Common spelling corrections, synonyms, and title-first relevance when searching with the default newest sort. Explicit alphabetic/oldest/favorite/recent sorting retained. No new app records, external trackers, or access controls.
- Balanced 13-blade desktop and mobile layout, startup, Curiosity and Parent navigation remain intact. Existing artwork, favorite IDs, launch URLs and histories retained.

## QA and limitations
Verified exact live baseline: v32.13 catalog Git blob `0f756592e6b6aa9126f2611886cfaa51e66edc7b`; blade controller `38f9b63326a4cdfa0b861f748de7901e63fcf735`. Static comparisons confirm every original field and collection remains unchanged except additive search keywords and top-level version/date metadata. Node syntax check passed. 84 previous regression assertions plus 120 new discovery assertions passed in Chromium, desktop 1366x768, touch portrait 390x844, and touch landscape 932x430. New tests cover default grids, order, all 40 Arcade entries on shelves, all 39 games via direct collection, grid toggle, favorites, common search queries and rank, alphabetical sorting, typo suggestion, and grid overflow. First attempted test clicked the deliberately clipped active desktop tab; the new explicit return control was then tested successfully. Browser QA used an older homepage snapshot with the hash-matched current catalog and controller; exact latest homepage source was examined via GitHub but could not be downloaded into the container. Local storage/catalog fetch simulated, some external images absent in the harness. Physical devices, live deployment, and individual launch links not independently verified. No repository changes made. See test-results.json and discovery-tests.json for assertions.
