import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { productRoutes } from "../../src/content/routes";

for (const route of productRoutes) {
  test(`${route} renders and has no automatically detectable accessibility violations`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main")).toBeVisible();
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
