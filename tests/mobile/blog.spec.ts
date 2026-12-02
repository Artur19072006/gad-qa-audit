import { expect, test } from "../fixtures";

test("the article list is reachable and fits the mobile viewport", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Articles Explore/ }).click();
  await expect(page.getByTestId(/^article-\d+-title$/).first()).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("an article card opens readable detail at the mobile viewport", async ({
  page,
}) => {
  await page.goto("/articles.html");
  const title = page.getByTestId(/^article-\d+-title$/).first();
  await expect(title).toBeVisible();
  const name = (await title.innerText()).trim();
  await title.getByRole("link").click();
  await expect(page.getByRole("cell", { name, exact: true })).toBeVisible();
});
