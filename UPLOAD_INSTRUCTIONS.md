# Upload checklist — Logic Sweep and PlayForge

**A. Create a separate game repo:** https://github.com/new → owner `jkramer-cloud`, name `logic-sweep`.

Upload the contents of **Logic-Sweep-v1.1-GitHub-Ready.zip** into that new repository. In Settings → Pages choose Deploy from branch, `main` / `(root)`. Verify https://jkramer-cloud.github.io/logic-sweep/ works before continuing.

**B. Update the EXISTING PlayForge repo:** https://github.com/jkramer-cloud/jkramer-cloud.github.io

From **this** PlayForge ZIP, upload or replace only these paths:

```
index.html                         REPLACE existing complete file
activities.json                    REPLACE existing complete file
README.md                          REPLACE existing complete file
assets/card-art/logic-sweep.webp   ADD a new file
```

Do not delete any existing artwork, `living-world`, existing games or other repository files. Existing site source verified as v31.67; if updated beyond that, stop and reconcile before replacing. Commit to `main`; do not create a new PlayForge repo.

**C. Verify:** at https://jkramer-cloud.github.io/ search Logic Sweep, check Strategy & Logic, launch game, try Sunburst and Orchard, then spot-check previously published activities and the optional Living World.
