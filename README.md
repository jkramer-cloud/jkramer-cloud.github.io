# PlayForge — Pin Spin: Color Rush v1.0 / Catalog 32.18

Upload these four files to the existing `jkramer-cloud/jkramer-cloud.github.io` repository, preserving paths. No separate game repository is required.

- `activities.json` — complete root catalog, 111 entries (all 110 currently live entries plus Pin Spin).
- `assets/blades-v2/blades.js` — existing controller; only displayed build label changed from 32.16 to 32.18.
- `assets/card-art/pin-spin.webp` — new 900 × 600 illustrated card.
- `pin-spin/index.html` — complete standalone game, new folder.

Extract the ZIP; upload the four files, not the ZIP or this README. GitHub's browser uploader preserves directory structure when dragging extracted folders. Upload game and artwork first if working in separate commits, then catalog and controller. No homepage, Living World, other game, or blade-layout changes. After Pages deploys, open https://jkramer-cloud.github.io/pin-spin/ and check Back to PlayForge, Arcade / Puzzles & brain games, Arcade / Action & adventure, All arcade games, and search for Pin Spin. Check that the footer displays CATALOG 32.18. New Releases should include it during the configured release window. Planned first listing UTC December 14, 2026; if deploying on another UTC date, update the new entry's releaseDate to the actual first listing date.

## Baseline safety

Live GitHub catalog 32.16 and blade controller were read and matched byte-for-byte with the recovered 32.16 archive using Git blob hashes: catalog b402255d2108308d7dc20cfe0e1846d573ad895e; controller c714c4aa2da4d057aaaa9812db61bf979e61cfa6. A separately prepared Collection Vault 32.17 package was not installed in the verified live catalog. This update deliberately leaves that pending app out and uses version 32.18 to avoid reusing its version. If you installed 32.17 or made other changes after this baseline, do not replace the catalog/controller with this ZIP without merging first. Nothing has been published. All 110 existing live catalog records are exactly retained. Browser-based game checks passed; real deployed card, storage persistence and physical device testing are still needed.
