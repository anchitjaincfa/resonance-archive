import { expect, test } from "@playwright/test";

const completeScenario = "?price=14900&units=400&refund=400&fee=500&fixed=1250000&share=2300";

test("model and studio restore an identical complete shared-calculator scenario", async ({ page }) => {
  const royalties: string[] = [];
  const afterFixedCosts: string[] = [];
  for (const route of ["/model", "/studio"]) {
    await page.goto(`${route}${completeScenario}`);
    await expect(page.getByText("Scenario loaded from this URL.")).toBeVisible();
    await expect(page.getByLabel("Paid units input")).toHaveValue("400");
    await expect(page.getByLabel("Concept price input")).toHaveValue("14900");
    await expect(page.getByLabel("Performer share input")).toHaveValue("2300");

    const field = page.locator('[data-economics-field="performer-royalty"]');
    await expect(field).toBeVisible();
    await expect(field).toHaveAttribute("data-cents", "1247428");
    await expect(field).toHaveText("$12,474");
    royalties.push(await field.getAttribute("data-cents") ?? "");

    const afterFixed = page.locator('[data-economics-field="after-fixed-costs"]');
    await expect(afterFixed).toBeVisible();
    await expect(afterFixed).toHaveAttribute("data-cents", "2926172");
    await expect(afterFixed).toHaveText("$29,262");
    afterFixedCosts.push(await afterFixed.getAttribute("data-cents") ?? "");
  }
  expect(royalties).toEqual(["1247428", "1247428"]);
  expect(afterFixedCosts).toEqual(["2926172", "2926172"]);
});
