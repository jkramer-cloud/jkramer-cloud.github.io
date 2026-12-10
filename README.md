# PlayForge catalog organization — Batches 1–2 (v32.13)

## Install (optional test release; Batches 3–4 will be cumulative)

Extract the ZIP. Replace only the following files in the main PlayForge repository `jkramer-cloud/jkramer-cloud.github.io`:

- `activities.json` at the repository root
- `assets/blades-v2/blades.js` at the same path in the repository

No other changes are needed. The update is cumulative with the Music blade and the balanced mobile blade controller. Do not upload the audit CSV or JSON test reports to the site unless you specifically want them there. No artwork, individual app, Living World, or homepage files are replaced. Once GitHub Pages deploys, hard refresh (Ctrl+Shift+R) or open a private browser tab if the old script remains cached. The homepage script URL is unchanged; a versioned URL update would require a separately verified homepage update.

## What changed

- Reviewed all 109 catalog entries (64 available, 45 planned); 106 receive added collections, 330 tags total. Existing tags remain, all original IDs, descriptions, launch URLs, art paths, categories, audiences, status, release order and all other item attributes are unchanged.
- Every one of the 39 available games now qualifies for Arcade, not only the 29 previously covered. Bracket Forge is also discoverable as an event organization tool, rather than being counted as a game.
- Classic board games and card/tabletop games are the first two Arcade shelves. Dedicated puzzles, action, racing, defense, mystery, learning, and event shelves follow. The broad All arcade games topic opens the complete 39-game collection; old topic links remain supported without repeated broad preview shelves on the landing page.
- Refined Math, English & Reading, Science, World, Creative, Music, Life Skills, Student and Teacher topics. 54 available activities qualify for multiple catalog departments. This is navigation, not duplication of app records.
- Staff-only audience designations remain unchanged. New teacher subsections include the appropriately tagged staff-only items. These public navigation labels are not security or access controls.
- Home, Curiosity and Parents are not reclassified as standard catalog departments. Existing Parent links, including Conversation Bridge, remain in place.
- The 13 blade icons, desktop flex arrangement, mobile balanced rows, startup controls, and existing artwork and links remain unchanged. The small blade footer now shows CATALOG 32.13 as a cache/version indicator.

## Baselines and verification

Current GitHub catalog Git blob `a4bc3a7d6f974e87cefe93d90fcbe23825176328` (v32.12), and mobile-balanced blade controller Git blob `80fb1e3bcedd7fba3822dc5cafe7b767da41194e` both matched the local source byte-for-byte before editing. If the live catalog or blade controller has changed since this baseline, merge those changes before replacing files.

Static checks: 109 unique IDs; every item retained; no changes to existing item fields except additive collections; every available game included in Arcade; all original collections preserved; no duplicate tags; staff-only entries excluded from regular department membership. Node syntax check passed.

Chromium integration checks: 84 assertions passed using an earlier homepage snapshot, its embedded test harness, the updated controller, and the complete replacement catalog. Desktop 1366x768, touch portrait 390x844, and touch landscape 932x430. Tested actual Arcade button and all-games topic clicks, first two shelves, all 39 actual full-collection cards, selected cross-listings in eight departments, teacher-only topic navigation, parent pane, desktop flex, 4/5/4 and 7/6 mobile rows, and absence of page errors. See test-results.json. The latest full live homepage and physical mobile browsers were not run in this test environment. Browser storage and external catalog loading were simulated. Launch links were preserved but not independently opened or revalidated. No live repository changes were made.

## Deferred to Batches 3–4

Expanded shelf presentation and visibility (existing horizontal preview shelves still show at most ten cards; click View all or choose the full-game topic for more), search improvements, final live-source integration review and broader regression testing. This package can be tested now, or held until the cumulative Batches 3–4 release.
