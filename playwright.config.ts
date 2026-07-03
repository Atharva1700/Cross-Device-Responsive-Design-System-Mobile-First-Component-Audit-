import { defineConfig } from "@playwright/test";

/**
 * Visual regression config.
 *
 * We don't rely on Playwright's built-in device presets, because this
 * suite is testing CONTAINER-level breakpoints, not just viewport
 * emulation. The viewport is still set per-project to the 5 documented
 * breakpoints so that the app-shell + container queries resolve the
 * way they would on a real device of that width, but the assertions
 * in tests/visual-regression.spec.ts screenshot individual component
 * containers, not just the full page.
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  retries: 1,
  reporter: [["html", { open: "never" }], ["list"]],
  webServer: {
    command: "npm run dev -- --port 5173",
    url: "http://localhost:5173",
    reuseExistingServer: true,
    timeout: 30_000,
  },
  use: {
    baseURL: "http://localhost:5173",
    trace: "retain-on-failure",
  },
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.02 },
  },
  projects: [
    { name: "xs-320", use: { viewport: { width: 320, height: 800 } } },
    { name: "sm-480", use: { viewport: { width: 480, height: 900 } } },
    { name: "md-768", use: { viewport: { width: 768, height: 1024 } } },
    { name: "lg-1024", use: { viewport: { width: 1024, height: 900 } } },
    { name: "xl-1280", use: { viewport: { width: 1280, height: 900 } } },
  ],
});
