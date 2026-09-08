import { expect, test } from "@playwright/test";
import { productRoutes } from "../../src/content/routes";

for (const route of productRoutes) {
  test(`${route} is present in the exported artifact`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main")).toBeVisible();
  });
}

test("every internal link resolves in the exported artifact", async ({ page, request, baseURL }) => {
  const checked = new Set<string>();
  for (const route of productRoutes) {
    await page.goto(route);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll(nodes => nodes.map(node => node.getAttribute("href")).filter((href): href is string => Boolean(href)));
    for (const href of hrefs) {
      const path = new URL(href, baseURL).pathname;
      if (checked.has(path)) continue;
      checked.add(path);
      const response = await request.get(path);
      expect(response.status(), `Broken internal link ${href} found on ${route}`).toBe(200);
    }
  }
});
