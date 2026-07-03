import { test, expect, type Page } from "@playwright/test";

/**
 * Visual regression suite.
 *
 * Each project in playwright.config.ts pins the viewport to one of the
 * 5 documented breakpoints (xs/sm/md/lg/xl). Within each run we screenshot
 * the individual component containers (not the whole page) so a diff
 * points straight at which component broke, and assert a handful of
 * structural expectations that mirror the container-query rules in the
 * component CSS (e.g. "hamburger hidden at md+", "table becomes cards
 * below 480px").
 *
 * Run: npm run test:visual
 * Update baselines after an intentional change: npm run test:visual:update
 */

async function gotoApp(page: Page) {
  await page.goto("/");
  await page.waitForSelector('[data-testid="app-shell"]');
}

test.describe("NavBar", () => {
  test("matches breakpoint snapshot", async ({ page }, testInfo) => {
    await gotoApp(page);
    const nav = page.locator(".nb-container");
    await expect(nav).toHaveScreenshot(`navbar-${testInfo.project.name}.png`);
  });

  test("collapses to hamburger below md, inline above", async ({ page }, testInfo) => {
    await gotoApp(page);
    const width = page.viewportSize()!.width;
    const hamburger = page.locator(".nb-hamburger");
    if (width < 768) {
      await expect(hamburger).toBeVisible();
    } else {
      await expect(hamburger).toBeHidden();
      await expect(page.locator(".nb-links")).toBeVisible();
    }
  });
});

test.describe("FilterPanel", () => {
  test("matches breakpoint snapshot", async ({ page }, testInfo) => {
    await gotoApp(page);
    const panel = page.locator(".fp-container");
    await expect(panel).toHaveScreenshot(`filterpanel-${testInfo.project.name}.png`);
  });

  test("is accordion below sm, always-open at sm+", async ({ page }) => {
    await gotoApp(page);
    const width = page.viewportSize()!.width;
    const body = page.locator("#fp-body");
    if (width < 480) {
      await expect(body).toBeHidden();
      await page.locator(".fp-toggle").click();
      await expect(body).toBeVisible();
    } else {
      await expect(body).toBeVisible();
    }
  });
});

test.describe("DataTable", () => {
  test("matches breakpoint snapshot", async ({ page }, testInfo) => {
    await gotoApp(page);
    const table = page.locator(".dt-container");
    await expect(table).toHaveScreenshot(`datatable-${testInfo.project.name}.png`);
  });

  test("collapses to stacked cards below 480px", async ({ page }) => {
    await gotoApp(page);
    const width = page.viewportSize()!.width;
    const thead = page.locator(".dt-table thead");
    if (width < 480) {
      // thead is visually hidden (clipped), not removed, for a11y
      await expect(thead).toHaveCSS("clip", "rect(0px, 0px, 0px, 0px)");
    } else {
      await expect(thead).toBeVisible();
    }
  });
});

test.describe("Modal", () => {
  test("matches breakpoint snapshot", async ({ page }, testInfo) => {
    await gotoApp(page);
    await page.getByRole("button", { name: "Open order detail" }).click();
    const dialog = page.locator(".modal-dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveScreenshot(`modal-${testInfo.project.name}.png`);
  });

  test("full-screen sheet below 480px, centered dialog at 480px+", async ({ page }) => {
    await gotoApp(page);
    await page.getByRole("button", { name: "Open order detail" }).click();
    const width = page.viewportSize()!.width;
    const dialog = page.locator(".modal-dialog");
    const box = await dialog.boundingBox();
    expect(box).not.toBeNull();
    if (width < 480) {
      expect(box!.width).toBeCloseTo(width, 0);
    } else {
      expect(box!.width).toBeLessThanOrEqual(640);
    }
  });
});
