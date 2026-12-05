# PlayForge Blades v32.3 — Phase 5 release candidate

Independent educational games and classroom tools. Homepage: https://jkramer-cloud.github.io/

All five development phases are included. The update-only archive is intended for manual installation over the verified v32.2 live baseline (homepage Git blob `66be1527d302d8175e19b5f04952f2fd93c307dd`, catalog blob `b460484679323630de1d8fbefcb633dcf810f9f0`). No previous Blades previews need to be installed. No GitHub changes were made during this build.

## Phase 5 changes

- More usable panel width and smaller shelves on classroom-sized screens, narrow-screen layout, and keyboard focus indicators.
- Arrow keys wrap between blades; Home and End select the first and last blade while blade navigation has focus.
- Startup canvas workload reduced; reduced-motion behavior and opt-in sound retained.
- Original layout preferences cannot override Blades during ordinary startup. Developer recovery: `?legacy=1`.
- Missing startup script falls back to the original layout rather than hiding the catalog.
- All 99 v32.2 catalog entries and their available artwork paths are preserved. No individual game files are changed.

## Install manually

See UPLOAD_INSTRUCTIONS.md. The only website files to upload from the update-only package are root `index.html` and all eight files in `assets/blades-v2/`. Keep the original `activities.json`, `README.md`, existing assets, first-aid page, and Living World files in place. The included documentation and JSON test reports are local references, not required uploads. The full local-preview ZIP is for review, not for bulk upload.

## Validation and remaining release gate

65 passing automated assertions across the Phase 5 regression (33), startup (18), and additional responsive/keyboard/fallback (14) fixture suites. The actual catalog is byte-identical to v32.2; all 54 available entries have their referenced artwork in the full preview. Tests were in headless Chromium using inlined fixtures, synthetic browser storage and blocked external networking; no uncaught page errors were recorded in those suites. These are not physical Chromebook or deployed-origin tests. Live weather, opt-in Living World rendering, actual browser audio/autoplay, production local-storage behavior and game launches still need a real-device smoke test. Startup character motions are subtle artwork deformation, not full character rigging. Visual fidelity to the original concept is approximate. Sound is off by default. A rollout should be verified on one Chromebook before classroom-wide use.

---

## Historical development notes (superseded installation instructions)

# PlayForge Blades — Phase 4: Animated Startup (local development preview)

**Do not publish yet.** Extract the complete archive into a new folder and open `index.html`. Keep the folders intact; a local static web server is preferred for deployment-like review. No GitHub writes were performed. This is cumulative with Phase 3; no earlier preview needs to be installed.

## New in Phase 4

- 3.2-second startup with a panorama, blue/gold energy trails, particles, logo reveal and staggered dashboard arrival; skip or disable at any time.
- Actual original logo, with localized canvas deformations of the adventurer's head/shoulder and each dog's head/ears; Zoey and Bailey's visible tails move, Missy's shoulder shifts. These are subtle movements of the existing flat illustration, not independently redrawn full-body animation or new character sprites. The wordmark is not warped. Movement phase varies each time.
- Original synthesized 3.15-second startup chime (`assets/blades-v2/startup-chime.wav`), opt-in and muted by default. Browser autoplay restrictions may prevent audio on a fresh opening; use Startup → Enable startup sound → Replay startup. Skipping or hiding the tab stops audio and canvas animation. No external media or libraries.
- Four fixed local-calendar variations for Jan 1, July 4, Oct 31 and Dec 25; color and short caption changes only, not replacements for existing Living World events. Other dates use standard startup.
- Reduced motion suppresses automatic intro and shows a short static, silent logo on explicit replay. All new preferences remain local to the browser. Existing intro/motion preference keys retained; sound uses its own key.

## Validation

33 Phase 3 regression assertions and 18 targeted startup assertions passed in headless Chromium using an inlined fixture, simulated storage, and external networking blocked. Targeted checks verified pixel changes in each dog's region and the adventurer, unchanged wordmark pixels, skip, replay, stored preferences, reduced motion, and mocked sound play/pause calls. The WAV is a valid PCM audio file; audible output and real browser autoplay behavior have not been verified. Actual Chromebook performance, production-origin local storage, live weather, Living World rendering, and special-date variants on physical devices remain to be tested. The catalog and all original assets, including first-aid and Living World files, are unchanged from Phase 3. No game files changed.

See `PHASE4-TEST-RESULTS.json` and `PHASE4-STARTUP-TEST-RESULTS.json`. Phase 5 is final optimization and release preparation. Do not upload this preview to GitHub.

---

## Phase 3 documentation (retained for history)

# PlayForge Blades — Phase 3: Cinematic Edition (local development preview)

**Do not publish yet.** Extract the complete ZIP into a new folder and open `index.html` for a local preview. A local static web server gives the closest experience to deployment. All 99 catalog records and all previous game artwork, branding, Living World code and other assets are retained. No GitHub writes occurred.

Phase 3 builds directly on Phase 2. It adds a small scoped `assets/blades-v2/cinematic.css` stylesheet and an optimized panorama WebP derived from the existing valley-master artwork, plus the stylesheet link and Phase 3 label. The header panorama is a decorative crop, not a new live weather simulation; enhanced/ultra Living World mode suppresses this decorative image. The original scene, weather and hidden-world logic are unchanged. The panorama also replaces the basic SVG backdrop during the existing startup. Glossy panel bevels, stronger lighting, reflective floor accents, and polished card surfaces are implemented with CSS. No new runtime dependencies. No independent dog animations or audio yet (Phase 4). The original brand logo and actual catalog art are used, not the generated mockup. The visual match remains approximate.

33 Chromium fixture checks passed with no uncaught page errors after supplying a valid base URL for the fixture. Browser direct navigation is restricted here, so testing uses an inlined about:blank fixture with synthetic storage/catalog and offline external network. Live weather, opt-in Living World rendering, actual device performance and production deployment still need validation. See PHASE3-TEST-RESULTS.json. The earlier Phase 2 report remains for reference.

## Phase 2 documentation (retained)

# PlayForge Blades — Phase 2 (local development preview)

This cumulative development build integrates the Phase 1 Blades shell into the exact PlayForge v32.2 homepage and activity catalog, recovered from the previous update archive. The original GitHub blob IDs were independently matched to the recovered files: homepage `66be1527d302d8175e19b5f04952f2fd93c307dd`, catalog `b460484679323630de1d8fbefcb633dcf810f9f0`.

## Review locally — do not upload this build yet

1. Extract this ZIP into a new folder. Keep all folders and filenames together.
2. Open `index.html` in a desktop browser. The embedded catalog works without the external JSON request. For the closest deployment-equivalent behavior (including dynamic modules and JSON), serve the extracted folder using an ordinary local static web server.
3. The existing games still launch their normal published URLs. No individual game files are included or changed.
4. Do not replace your live homepage yet. Phase 3 will focus on visual fidelity; Phase 4 on the individual character/dog startup animations and audio; Phase 5 on performance and actual Chromebook/deployment testing.

## Integrated features

- Home and nine existing departments; color-coded expanding blades on desktop and two rows of tabs on smaller screens. The existing catalog engine supplies the shelves, art, search, details, teacher picks, discovery, full department catalog, favorites, history and planned roadmap.
- Original 99 entries: 54 available and 45 planned. All 54 referenced card-art paths are present in this review package. The original `activities.json` is unchanged.
- Original weather, clock, seasonal scenery, customization, Living World files, help resources and first-aid page remain in the package. The old homepage's feature code remains in `index.html`; only small UI hooks were added/adjusted.
- The normal layout chooser is hidden. For developer recovery, append `?legacy=1` to the homepage URL; this restores the original presentation and its saved view preference. It is not a security boundary. Full department catalog mode still works inside the new blades.
- Original local storage keys for favorites and recent history retained. New startup preferences use separate keys. No account, new tracking or cross-device sync.
- Startup uses the actual existing PlayForge logo with the adventurer and three dogs. A roughly 3.4-second silent sequence includes energy effects, logo reveal, automatic exit and skip; reduced motion suppresses automatic startup. Individual dog motions, sound and holiday startup variants remain future work.

## Test results and limitations

33 automated Chromium fixture assertions passed; 4 inline scripts and the new adapter passed Node syntax checking. Tests use the real site source, local assets embedded for testing, a simulated browser storage/catalog, and offline weather. The legacy flag was simulated. There were no uncaught JavaScript errors in the desktop, mobile and legacy fixtures. Direct file/localhost navigation is restricted in the test environment, so a deployed-origin test, real browser persistence, live weather, game-launch destinations, opt-in Living World rendering and physical Chromebooks have **not** been fully validated. Existing art, settings and code are retained, not a claim that every original feature is regression-tested.

The preview screenshots use seeded example favorites and launch history. They are actual browser renders of the integrated UI, not generated concept images.

## Later upload files (information only)

The changed website files are `index.html` and the three new files inside `assets/blades-v2/`. Other files are included for local review. No GitHub writes were performed. Do not upload this ZIP as a release.

---

## Previous documentation (preserved)

# PlayForge — Games, Tools & Adventures

**PlayForge is an independent educational arcade and resource hub for students, teachers, and curious learners.** Formerly known as Naches Learning Hub, it brings browser-based games, simulations, creative activities, and classroom tools together in one illustrated, searchable directory. It is inspired by Washington's Naches and Yakima Valley, but is not an official school district website.

[**Open PlayForge**](https://jkramer-cloud.github.io/) · [Activity catalog](activities.json)

| Current release | Listed as available | In development | Total catalog entries |
| --- | ---: | ---: | ---: |
| v32.1 — December 3, 2026 | 53 | 45 | 98 |

The available catalog contains 33 games, 15 tools, and 5 simulations. Availability reflects the catalog's published status; individual apps may be in beta, and school network access may vary.

## What's new in v32.1

A compact mountain-adventure wordmark featuring the orange-jacketed hiker and three dogs replaces the previous anvil logo. New favicon and touch icon use a simplified mountain motif with orange, blue and pink accents. The site uses its existing living valley for the compact welcome strip. Search now precedes the compact discovery shortcuts; the full department links and all four browse styles are available in Departments and View menus. Weather, clock, scene customization, tech support, first aid resources and project links remain accessible. The primary Surprise me button opens the existing filter-aware activity preview. The catalog is unchanged apart from its release metadata; existing storage keys, departments, artwork, scene and Living World files are preserved.

## What's new in v32.0

PlayForge 32.0 reorganizes the educational arcade into nine illustrated departments. All 98 catalog records (53 available, 45 planned), the 53 existing activity posters, and the original scenery and Living World files are retained.

- Nine independently generated 4:3 department cards and nine matching independent 3:1 panoramic banners, optimized as WebP files.
- Expandable department menu, compact homepage gateways, horizontal activity shelves, topic shortcuts and Arcade, Catalog, Compact and Classic browsing views.
- Global search with keyword aliases, limited typo suggestions, keyboard selection and empty-result recovery.
- Browser-local recent launches, favorites, related suggestions, estimated session lengths, shared-device/collaborative play collections, Surprise Me and configurable teacher picks. Estimates are not completion guarantees; teacher picks are local to the browser.
- Browsing context and scroll restoration via `https://jkramer-cloud.github.io/?return=1` for apps using the return link; older standalone apps are not modified by this update.
- Optional catalog `artwork` paths, an embedded offline fallback, reduced redundant rendering and hidden-tab decorative canvas suspension.

The Teacher Resource Center is organizational, not an authenticated staff-only area. This release package is ready for manual upload; deployment has not been performed. See the verification and practical testing notes below.

## What's new

### v31.72 — Classroom Architect

[Classroom Architect](https://jkramer-cloud.github.io/classroom-architect/) is a staff-designated classroom planning tool with manual and automatic furniture layouts, connected rooms, computer stations, shared rosters, seating rules, attendance, PE formations, and printable charts. Its workspace is browser-local; backups are recommended, and district data-handling requirements should be confirmed before entering student records. The app includes a Back to PlayForge link.

### v31.71 — Peg Quest

[Peg Quest](https://jkramer-cloud.github.io/peg-quest/) brings classic peg solitaire to the arcade with six board layouts, six visual themes, three difficulty levels, verified starting puzzles, animated jumps, and optional hints and undo. The objective is to leave a single marble on the board while practicing spatial reasoning and strategic planning.

Recent additions also include [Summit Quest](https://jkramer-cloud.github.io/summit-quest/), [BeadWorks](https://jkramer-cloud.github.io/beadworks/), [Logic Sweep](https://jkramer-cloud.github.io/logic-sweep/), [Bracket Forge](https://jkramer-cloud.github.io/bracket-forge/), [Market Masters](https://jkramer-cloud.github.io/market-masters/), and [TechGuide](https://jkramer-cloud.github.io/techguide/).

## Explore PlayForge

- Search by activity name, subject, or skill.
- Filter by subject, grade level, and activity type; grade suggestions are not restrictions.
- Sort by newest, oldest, name, favorites, or recently opened.
- Discover new releases through illustrated cards and activity shelves.
- Save favorites and revisit recently launched activities in the same browser.
- Explore the development roadmap, with a rotating spotlight and a full list of planned activities.
- Personalize the animated valley scenery through **Customize Scene**.

Most activities are designed for elementary or middle school learners, with some extending into high school and adult use. Individual apps have their own directions, difficulty settings, and learning goals. Some focus on academic practice, while others develop reasoning, creativity, collaboration, or practical skills through play.

## Available activity directory

The following 53 entries are listed as available in the v31.72 catalog. Categories follow the current catalog; some activities span several subjects. **Staff resources** are identified separately where the catalog explicitly marks them.

### Mathematics & number sense

- [Addition & Subtraction Battleship](https://jkramer-cloud.github.io/addition-subtraction-battleship/)
- [Multiplication Battleship](https://jkramer-cloud.github.io/multiplication-battleship/)
- [Learning Highway](https://jkramer-cloud.github.io/learning-highway/)
- [Mathjong: Tile Quest](https://jkramer-cloud.github.io/mathjong-tile-quest/)
- [MathDrop Four: Connect to Conquer](https://jkramer-cloud.github.io/mathdrop-four/)
- [Math Maze Adventures](https://jkramer-cloud.github.io/math-maze-adventures/)
- [Math Rush: Endless Run](https://jkramer-cloud.github.io/math-rush-endless-run/)
- [Coordinate Pixel Quest](https://jkramer-cloud.github.io/coordinate-pixel-quest/)
- [Line Multiplication Lab](https://jkramer-cloud.github.io/line-multiplication-lab/)
- [Pizza Lab: From Dough to Oven](https://jkramer-cloud.github.io/pizza-dough-lab/)
- [Mathbound: Siege of the Realms](https://jkramer-cloud.github.io/mathbound-siege-of-the-realms/)
- [Throttle Quest](https://jkramer-cloud.github.io/throttle-quest/)
- [BeadWorks: Digital Abacus](https://jkramer-cloud.github.io/beadworks/)

### English language arts & typing

- [Mystery Detectives](https://jkramer-cloud.github.io/mystery-detectives/)
- [KeyQuest: Typing Evolution](https://jkramer-cloud.github.io/keyquest-typing/)
- [Grizzly Rapids](https://jkramer-cloud.github.io/grizzly-rapids/)
- [Space Type Defender](https://jkramer-cloud.github.io/space-type-defender/)
- [ELA Writing Workshop](https://jkramer-cloud.github.io/ela-writing-workshop/)
- [Crossy Words](https://jkramer-cloud.github.io/crossy-words/)
- [Valley Word Quest: Daily Dash](https://jkramer-cloud.github.io/valley-word-quest/)
- [Grammar Kingdom: Sentence Siege](https://jkramer-cloud.github.io/grammar-kingdom-sentence-siege/)

### Reading support

- [A.S.C.E.N.D.A.N.T. Reader](https://jkramer-cloud.github.io/ASCENDANT-Cognitive-Reading-System/)

### Science & engineering

- [Periodic Table Battleship](https://jkramer-cloud.github.io/periodic-table-battleship/)
- [Valley Star Scout](https://jkramer-cloud.github.io/valley-star-scout/)
- [Science Investigation Lab](https://jkramer-cloud.github.io/science-investigation-lab/)
- [CSI: Naches](https://jkramer-cloud.github.io/csi-naches/)
- [Bridge Builder Challenge](https://jkramer-cloud.github.io/bridge-builder-challenge/)

### Strategy, logic & puzzles

- [Chess Academy](https://jkramer-cloud.github.io/immortal-snail-chess-3d/)
- [Stackline: Dimensional Tic Tac Toe](https://jkramer-cloud.github.io/stackline-dimensional-tic-tac-toe/)
- [Checkers Academy Deluxe](https://jkramer-cloud.github.io/checkers-academy/)
- [Cipher Quest: Codebreakers](https://jkramer-cloud.github.io/cipher-quest-codebreakers/)
- [Marble Summit](https://jkramer-cloud.github.io/marble-summit/)
- [Sudoku Quest](https://jkramer-cloud.github.io/sudoku-quest/)
- [Logic Sweep](https://jkramer-cloud.github.io/logic-sweep/)
- [Peg Quest](https://jkramer-cloud.github.io/peg-quest/)

### Geography & social studies

- [Valley Geography Quest](https://jkramer-cloud.github.io/valley-geography-quest/)

### Life skills & financial literacy

- [Nachesopoly: Valley Ventures](https://jkramer-cloud.github.io/nachesopoly/)
- [Budget Bites](https://jkramer-cloud.github.io/budget-bites/)
- [Valley Life Journey](https://jkramer-cloud.github.io/valley-life-journey/)
- [Fieldcraft: Survival & Self-Reliance Academy](https://jkramer-cloud.github.io/fieldcraft/)
- [Market Masters: Financial Adventure](https://jkramer-cloud.github.io/market-masters/)

### Physical education, sports & safety

- [Playbook Tactics — Basketball](https://jkramer-cloud.github.io/playbook-tactics/)
- [Team Scorekeeper — Basketball](https://jkramer-cloud.github.io/team-scorekeeper/) — staff resource
- [Motion Quest: Move with the Crew](https://jkramer-cloud.github.io/motion-quest/)
- [Emergency Ready](https://jkramer-cloud.github.io/first-aid.html) — staff resource

### Learning adventures & classroom tools

- [Naches Knowledge Showdown](https://jkramer-cloud.github.io/naches-knowledge-showdown/)
- [ClassTempo: Classroom Timer Studio](https://jkramer-cloud.github.io/classtempo/)
- [Class Compass: Student Planner](https://jkramer-cloud.github.io/class-compass/)
- [Color Clash Academy](https://jkramer-cloud.github.io/color-clash-academy/)
- [TechGuide: Student Technology Help Desk](https://jkramer-cloud.github.io/techguide/)
- [Bracket Forge](https://jkramer-cloud.github.io/bracket-forge/)
- [Classroom Architect](https://jkramer-cloud.github.io/classroom-architect/) — staff resource
- [Summit Quest: The Endless Ascent](https://jkramer-cloud.github.io/summit-quest/)

## Classroom use

PlayForge can support independent practice, enrichment, review, early-finisher activities, classroom competitions, and teacher-directed demonstrations. Select activities that fit instructional goals, student readiness, and school expectations. For physical activity, survival, and emergency-related resources, use appropriate adult supervision and authoritative instruction. Emergency Ready is a staff-designated educational resource, not a substitute for professional training, emergency services, or current medical advice. Market Masters uses simulated money and fictional prices; it is not investment advice.

The hub is a directory, not a learning management system, grading service, or central student account system. Each activity opens its own application. Teachers should evaluate the individual application's privacy practices and suitability before classroom adoption.

## Living valley and Scene Studio

PlayForge's background draws inspiration from the local valley landscape and changes with time of day, weather, seasons, wildlife illustrations, and special-day decorations. Open **Customize Scene** to preview conditions or return to automatic weather, choose time of day and seasonal options, adjust animation intensity, or turn scenery motion off. Settings are saved in the browser.

Weather defaults to Naches, Washington. Device-location weather is optional and requires browser permission. The site uses [Open-Meteo](https://open-meteo.com/) for weather and sunrise/sunset data and the [National Weather Service](https://www.weather.gov/) for available alerts. When device location is chosen, approximate coordinates are sent to the weather services for requests; the page states that coordinates are not saved. If weather data is unavailable, seasonal scenery provides a fallback. The scene is decorative and must not be relied on for urgent weather or safety decisions.

## Development roadmap

The catalog contains 45 planned entries. They are ideas, not promises of release or playable applications. The full roadmap is visible on the site and is maintained in `activities.json`.

| Area | Planned entries |
| --- | ---: |
| Mathematics & number sense | 5 |
| English language arts & typing | 3 |
| Science & engineering | 5 |
| Strategy, logic & puzzles | 2 |
| Geography & social studies | 2 |
| Life skills & financial literacy | 1 |
| Physical education, sports & safety | 4 |
| Learning adventures & classroom tools | 7 |
| Creative design & digital literacy | 4 |
| Music | 12 |

## Repository and maintenance

This repository hosts the central directory at `jkramer-cloud.github.io`. Individual activities generally have separate repositories and deployment URLs. Updating the hub does not replace those applications or their local saved progress.

Key hub files and directories:

```text
jkramer-cloud.github.io/
├── index.html                 # Hub interface, fallback catalog and site behavior
├── activities.json            # Primary activity catalog
├── README.md                  # Project documentation
└── assets/
    ├── card-art/              # Illustrated activity posters
    ├── department-art/        # Nine department gateways
    └── department-banners/    # Nine panoramic department headers
```

This is a simplified layout, not an exhaustive file tree. Retain all other existing site files, scenery assets, and resources when applying updates.

### Hosting

The hub is a static website served by GitHub Pages. It does not require a server-side application build to publish the main HTML and catalog.

1. Keep `index.html` and `activities.json` at the repository root.
2. Keep existing assets in their current paths.
3. In GitHub, use **Settings → Pages** and the repository's configured publishing source (normally the `main` branch and `/ (root)` for this site).
4. After deployment, check the live hub, filters, illustrated cards, weather controls, and activity links.

### Adding a new activity

1. Publish and test the standalone activity at its intended URL.
2. Add a unique entry to `activities.json` with its title, description, subject, skills, grade suggestions, activity type, status, and link. Follow the existing catalog schema and release ordering.
3. Synchronize the embedded fallback catalog in `index.html` so a catalog-loading failure cannot remove the activity from the hub.
4. Add its optimized WebP poster under `assets/card-art/` and specify its relative path in the catalog `artwork` field, e.g. `assets/card-art/my-game.webp`. Existing hard-coded mappings remain as a compatibility fallback. Specify appropriate `collections`, `keywords`, `gradeGroups`, `releaseOrder`, and optional `discovery` metadata (`sessionMinutes`, `repeatVisits`, `playStyle`) using the existing entries as examples. Synchronize the embedded fallback after editing.
5. Update the release metadata, verify that existing activities and site features remain intact, and test the published page.

Use `status: planned` for unreleased concepts; switch to `available` only once the activity is ready for launch. Avoid replacing the catalog with a partial list, deleting other activities, or overwriting the site's existing scenery and settings code.

### Privacy, browser storage and compatibility

The hub does not require a central student login. Favorites, recent activity history, and scene preferences are stored locally in the browser. Individual applications may use their own storage, export features, permissions, or network services. Local data does not necessarily synchronize across devices and may be lost when browser data is cleared. Review the documentation of each application before storing personal or sensitive information.

PlayForge is intended for modern desktop browsers and school Chromebooks. Individual apps vary in device support, offline functionality, and performance. The hub needs network access for live weather and to open remote activity websites. School web filtering may require allowing individual app URLs and weather service domains. Animation can be reduced or disabled through the scene controls.

## Ownership and project status

PlayForge is an independently maintained educational project. References to Naches, the valley, and classroom use describe its inspiration and educational context, not official school district ownership or endorsement. No new open-source license is granted by this README; refer to any applicable license in each repository. Third-party assets and services remain subject to their respective terms.

The project evolves as activities are developed, tested, and refined. The authoritative listing of available and planned activities is [`activities.json`](activities.json).

## Release verification and practical checks

The final package is based on RC4. Controlled headless Chromium tests passed for all nine gateways and panoramic headers, all 53 original activity posters, search and spelling suggestions, filters, keyboard navigation, Home, Classic, mobile layout, favorites, scene settings, external catalog merge and offline fallback, and horizontal and vertical return-location restoration. Enhanced Living World loaded from routed assets and switched back to Original. Winter, snow, winter celebrations and motion-off controls passed in controlled fixtures. No page errors or missing assets were observed in the completed checks.

Normal browser-origin navigation was blocked in the development environment, so tests used a storage shim and routed local assets. Actual Chromebook performance, native storage, live weather, external activity launches, Ultra Living World and the full special-date calendar still require practical verification. Hidden-tab animation suspension was implemented but not independently profiled. Final packaging checks verify catalog equality, JavaScript syntax, image decoding, and byte-level preservation against the supplied v31.72 archive. The package is not a claim of live deployment or full accessibility certification.
