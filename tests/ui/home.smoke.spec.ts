import { expect, test } from "../fixtures";

test("the GAD home page renders @smoke", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/GAD/i);
  await expect(
    page.getByRole("link", {
      name: /Articles Explore and create testing content/,
    }),
  ).toBeVisible();
});
