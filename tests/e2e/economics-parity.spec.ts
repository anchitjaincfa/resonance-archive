import { expect, test } from "@playwright/test";

test("model and studio expose identical shared-calculator results for the same scenario", async ({ page }) => {
  const values: string[] = [];
  for (const route of ["/model?units=500&price=12900&share=2000", "/studio?units=500&price=12900&share=2000"]) {
    await page.goto(route);
    const field = page.locator('[data-economics-field="performer-royalty"]');
    await expect(field).toBeVisible();
    values.push(await field.getAttribute("data-cents") ?? "");
  }
  expect(values[0]).not.toBe("");
  expect(values[1]).toBe(values[0]);
});
