# Screenshots

Populated by `npm run test:visual` (Playwright `toHaveScreenshot`).
Baseline images live alongside the spec under `tests/visual-regression.spec.ts-snapshots/`;
this folder holds the curated set referenced in `docs/BREAKPOINTS.md` and
in the project write-up / portfolio page.

To regenerate after an intentional visual change:

    npm run test:visual:update

Then copy the updated PNGs from the Playwright snapshots directory here.
