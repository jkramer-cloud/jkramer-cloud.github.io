# PlayForge 32.0 - update-only upload instructions

This package upgrades the supplied v31.72 repository snapshot. It contains 22 files: four replacement root files and 18 new WebP images. If the live repository has changed since that snapshot, reconcile those changes before replacing the root files. Keep a backup of the current repository or note the current commit for rollback.

1. Extract the ZIP on your computer.
2. Upload the extracted contents into the root of `jkramer-cloud.github.io` on its current publishing branch. Keep the `assets/department-art/` and `assets/department-banners/` paths intact. Replace `index.html`, `activities.json`, `README.md` and `UPLOAD_INSTRUCTIONS.md` when prompted. Do not upload the ZIP itself or an enclosing folder.
3. Keep every existing file not included here, especially `assets/card-art/`, `living-world/` and `first-aid.html`. Do not delete or replace the repository wholesale. No changes to individual game repositories or Pages settings are required.
4. Commit your changes using GitHub and check the Pages deployment. Open https://jkramer-cloud.github.io/ and confirm the version is 32.0.
5. On an actual school Chromebook, open all nine departments, launch representative activities, test search, favorites and the Back to PlayForge workflow, and verify saved settings, live weather and scene controls. Check Ultra Living World and special events separately. Roll back to the previous commit if a significant regression appears.

No GitHub writes were performed in preparing this package. The update preserves existing catalog activity records and storage keys. External games with older return links are unchanged.
