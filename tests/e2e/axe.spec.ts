import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { productRoutes } from "../../src/content/routes";

async function expectNoViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
}

for (const route of productRoutes) {
  test(`${route} has no automatically detectable accessibility violations`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expectNoViolations(page);
  });
}

test("verifier result and expanded QA details remain accessible", async ({ page }) => {
  await page.goto("/verify");
  await page.getByRole("button", { name: "Generate PCM + verify SHA-256" }).click();
  await expect(page.getByText("Verified byte match")).toBeVisible();
  await page.getByText("Cross-browser determinism QA").click();
  await expect(page.getByRole("heading", { name: "Deterministic PCM contract" })).toBeVisible();
  await expectNoViolations(page);
});

test("completed rights wizard remains accessible", async ({ page }) => {
  await page.goto("/submit");
  for (let step = 0; step < 3; step += 1) await page.getByRole("button", { name: "Continue" }).click();
  for (const checkbox of await page.getByRole("checkbox").all()) await checkbox.check();
  await page.getByRole("button", { name: "Generate local summary" }).click();
  await expect(page.getByRole("heading", { name: "Checklist documented; review still required." })).toBeVisible();
  await expectNoViolations(page);
});

test("populated local library remains accessible and renders every entry", async ({ page }) => {
  await page.goto("/library");
  await page.evaluate(() => window.localStorage.setItem("resonance-archive:library:v1", JSON.stringify({ version: 1, value: { entries: [
    { specimenId: "SYN-HRM-0001", license: "personal" },
    { specimenId: "SYN-BOW-0002", license: "professional" },
  ] } })));
  await page.reload();
  await expect(page.getByRole("heading", { name: "2 concept entries" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Reed Harmonium Study" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Synthetic concept specimen" })).toBeVisible();
  await expectNoViolations(page);
});
