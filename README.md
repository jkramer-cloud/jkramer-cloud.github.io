# PlayForge — Daily Spark catalog integration v32.16

**Install the separate Daily Spark app repository first.** The proposed URL is https://jkramer-cloud.github.io/daily-spark/ . Verify that it loads before listing it.

In the existing `jkramer-cloud/jkramer-cloud.github.io` repository upload/replace exactly these three files at their indicated paths:

- `activities.json` — root (complete replacement, 110 records).
- `assets/blades-v2/blades.js` — existing folder (cumulative v32.15 release-date controller with only its displayed build label advanced to 32.16).
- `assets/card-art/daily-spark.webp` — new illustrated 900×600 WebP.

Do not upload the ZIP, README, or verification JSON to the website. No homepage, Living World, blade layout, settings, game, or other artwork changes. No new blade. After Pages deploys, hard refresh and check footer CATALOG 32.16. Search for Daily Spark and check Student, Teacher, Math, ELA, Science, World, Creative, Music and Life Skills shelves where applicable. Verify the card artwork and launch target. It is listed as a learning tool, not an arcade game.

## Baseline and release metadata

The live catalog retrieved at preparation time was 32.14, 109 records; its exact blob matched the recovered local 32.14 archive (`8c37dd32cd73b332803701e7ec276a52c9e9c512`). The live blade controller also matched (`5224a88a99747d02fb40ce3206a3b3bad25e1706`). This update is cumulative with the previously delivered 32.15 release-date update, retaining every record and all release-date metadata plus controller behavior. If you already uploaded 32.15, this remains cumulative. If you have changed your catalog/controller after these baselines, do not overwrite those newer changes: merge them first. No live repository changes were made.

The new record's planned first listing is December 11, 2026 UTC (December 10 evening Pacific), assuming you deploy now. If publishing on a later UTC date, set its releaseDate to the actual first listing date before upload, and retain that date in future releases. It is not a verified deployment date yet. Other release dates remain unchanged. Release dates use the previous 32.15 rule (30 UTC calendar dates).

## Verification

All 109 v32.15 records are unchanged, and all original v32.14 fields are preserved. There is exactly one new ID, unique release order 75, valid existing collection names, a correctly named WebP, and the new URL matches the app's proposed repo name. Controller syntax checked. Main-site department rendering and actual hosted navigation remain to be verified; no current homepage was replaced. Artwork is an AI-generated illustration, converted to optimized WebP and visually inspected. See verification.json.
