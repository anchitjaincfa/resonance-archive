import { expect, test } from "@playwright/test";

test("projected performer statement is isolated for print", async ({ page }) => {
  await page.goto("/model");
  await page.emulateMedia({ media: "print" });

  const statement = page.getByRole("region", { name: "Reference title participation" });
  await expect(statement).toBeVisible();
  await expect(page.locator(".model-inputs")).toBeHidden();
  await expect(statement.getByRole("button", { name: "Print projected statement" })).toBeHidden();
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".site-footer")).toBeHidden();
});

const printableRecords = [
  ["/instruments/reed-harmonium-study", "specimen"],
  ["/instruments/reed-harmonium-study/provenance", "provenance"],
] as const;

for (const [route, record] of printableRecords) {
  test(`${record} record remains visible while interactive chrome is removed for print`, async ({ page }) => {
    await page.goto(route);
    await page.emulateMedia({ media: "print" });

    const printable = page.locator('[data-print-record="' + record + '"]');
    await expect(printable).toBeVisible();
    await expect(page.locator(".site-header")).toBeHidden();
    await expect(page.locator(".site-footer")).toBeHidden();
    await expect(page.locator(".prototype-banner")).toBeHidden();
    await expect(printable.locator(".actions, .record__actions")).toBeHidden();
    expect(await printable.evaluate(element => getComputedStyle(element).breakInside)).toBe("avoid");
  });
}
