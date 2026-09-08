import { expect, test } from "@playwright/test";

import { goldenRecipes, goldenSha256 } from "../../src/audio/goldens";

test("browser and production worker PCM match committed goldens byte-for-byte", async ({ page }, testInfo) => {
  const response = await page.goto("/verify");
  expect(response?.status()).toBe(200);

  await page.getByText("Cross-browser determinism QA").click();
  await page.getByRole("button", { name: "Run deterministic check" }).click();
  await expect(page.getByTestId("determinism-status")).toHaveText("All browser and worker goldens match.");

  const results = await page.getByTestId("determinism-results").locator("li").evaluateAll(nodes =>
    nodes.map(node => ({ ...((node as HTMLElement).dataset) })),
  );
  expect(results).toHaveLength(Object.keys(goldenRecipes).length);

  for (const [name, recipe] of Object.entries(goldenRecipes)) {
    const result = results.find(item => item.goldenName === name);
    expect(result, `${testInfo.project.name}: missing ${name}`).toBeDefined();
    expect(result?.byteLength).toBe(String(recipe.lengthFrames * 2));
    expect(result?.bytesEqual).toBe("true");
    expect(result?.formatMatches).toBe("true");
    expect(result?.browserSha256).toBe(goldenSha256[name as keyof typeof goldenSha256]);
    expect(result?.workerSha256).toBe(goldenSha256[name as keyof typeof goldenSha256]);
    expect(result?.expectedSha256).toBe(goldenSha256[name as keyof typeof goldenSha256]);
  }
});
