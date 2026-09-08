import { expect, test } from "@playwright/test";

const printableRecords = [
  ["/instruments/reed-harmonium-study", "specimen"],
  ["/instruments/reed-harmonium-study/provenance", "provenance"],
] as const;

for (const [route, record] of printableRecords) {
  test(`${record} record remains visible while site chrome is removed for print`, async ({ page }) => {
    await page.goto(route);
    await page.emulateMedia({ media: "print" });

    await expect(page.locator('[data-print-record="' + record + '"]')).toBeVisible();
    await expect(page.locator(".site-header")).toBeHidden();
    await expect(page.locator(".site-footer")).toBeHidden();
    await expect(page.locator(".prototype-banner")).toBeHidden();

    const breakInside = await page.locator('[data-print-record="' + record + '"]').evaluate(
      element => getComputedStyle(element).breakInside,
    );
    expect(breakInside).toBe("avoid");
  });
}
