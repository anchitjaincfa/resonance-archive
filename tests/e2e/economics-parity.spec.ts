import { expect, test } from "@playwright/test";

test("model and studio expose the same reference-scenario performer royalty", async ({ page }) => {
  const values: string[] = [];
  for (const route of ["/model", "/studio"]) {
    await page.goto(route);
    const field = page.locator('[data-economics-field="performer-royalty"]');
    await expect(field).toBeVisible();
    values.push(await field.getAttribute("data-cents") ?? "");
  }
  expect(values[0]).not.toBe("");
  expect(values[1]).toBe(values[0]);
});
