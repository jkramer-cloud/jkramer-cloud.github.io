# PlayForge — Balanced mobile blades

## Install
Replace `assets/blades-v2/blades.js` in the main PlayForge repository with the file in this ZIP. Leave all other website and application files unchanged. After GitHub Pages finishes deploying, reload the site; use Ctrl+Shift+R on desktop or a private tab on mobile if the old layout remains cached. The existing HTML script URL remains unchanged.

## Changes
- 13 blades: portrait 4/5/4, landscape 7/6, centered rows with equal-width buttons.
- Layout calculated from the blade count; narrow mobile screens use five columns maximum, landscape uses seven maximum. Touch tablets can use the mobile layout as well.
- Portrait controls at least 48 CSS pixels high and landscape controls at least 44 CSS pixels high.
- Desktop flex layout and sizing rule unchanged; no new blades or activity changes.
- If an older optional wildlife strip exists, position it after the complete blade grid, not over any button.

## Verification
Input controller Git blob: `8608c97681e5ef1fef13e7d445c6dc350e082e26` (matches the installed controller as checked in this conversation).
Node syntax check; 200 balanced-row configurations; Chromium tests using an earlier homepage snapshot with the updated controller and prior test catalog. Tested 320x700, 390x844, 430x932, 667x375, 844x390, 932x430, 800x1000, 1024x1366 touch, 1024x768 and 1366x768 desktop. Checked row balance, centering, non-overlapping blade rectangles, minimum touch dimensions, optional wildlife strip placement, panel positioning, rotation, Music/Arcade/Parents/Home navigation, and both music applications in the catalog. Mobile document overflow measured zero at these test sizes. No page errors observed on the tested mobile pages. Actual iOS Safari/Android browser and latest deployed Living World not tested. No changes were pushed to GitHub.
