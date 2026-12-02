import { expect, test } from "../fixtures";

const titlesId = /^article-\d+-title$/;

test.beforeEach(async ({ page }) => {
  await page.goto("/articles.html");
  await expect(page.getByTestId(titlesId)).toHaveCount(6);
});

test("selecting a card displays the same article title as the API", async ({
  page,
  request,
}) => {
  const title = page.getByTestId(titlesId).first();
  const id = (await title.getAttribute("data-testid"))?.match(/\d+/)?.[0];
  expect(id).toBeDefined();
  const expectedTitle = (await title.innerText()).trim();
  await title.getByRole("link").click();
  await expect(page).toHaveURL(new RegExp(`/article\\.html\\?id=${id}$`));
  await expect(
    page.getByRole("cell", { name: expectedTitle, exact: true }),
  ).toBeVisible();
  const response = await request.get(`/api/articles/${id}`);
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ title: expectedTitle });
});

test("next and previous page navigation changes and restores the article list", async ({
  page,
}) => {
  const titles = page.getByTestId(titlesId);
  const firstTitle = (await titles.first().innerText()).trim();
  await page.getByTestId("next-button").click();
  await expect(page.getByTestId("current-page")).toHaveText("2");
  await expect(titles).toHaveCount(6);
  await expect(titles.first()).not.toHaveText(firstTitle);
  await page.getByTestId("prev-button").click();
  await expect(page.getByTestId("current-page")).toHaveText("1");
  await expect(titles.first()).toHaveText(firstTitle);
});

test("reducing the page size renders three article cards", async ({ page }) => {
  await page.getByTestId("per-page-select").selectOption("3");
  await expect(page.getByTestId(titlesId)).toHaveCount(3);
});

test("switching title sort changes the order of the displayed results", async ({
  page,
}) => {
  const titles = page.getByTestId(titlesId);
  const orderByTitle = (url: string, order: string) => {
    const target = new URL(url);
    return (
      target.pathname === "/api/articles" &&
      target.searchParams.get("_sort") === "title" &&
      target.searchParams.get("_order") === order
    );
  };
  const ascendingResponse = page.waitForResponse((response) =>
    orderByTitle(response.url(), "ASC"),
  );
  await page.getByTestId("sorting-select").selectOption("title ASC");
  const ascending: { title: string }[] = await (await ascendingResponse).json();
  await expect(titles).toHaveText(ascending.map(({ title }) => title));

  const descendingResponse = page.waitForResponse((response) =>
    orderByTitle(response.url(), "DESC"),
  );
  await page.getByTestId("sorting-select").selectOption("title DESC");
  const descending: { title: string }[] = await (
    await descendingResponse
  ).json();
  await expect(titles).toHaveText(descending.map(({ title }) => title));
  expect(
    ascending[0].title.toLowerCase() < descending[0].title.toLowerCase(),
  ).toBe(true);
});

test("searching for a visible article finds the same title", async ({
  page,
}) => {
  const title = (await page.getByTestId(titlesId).first().innerText()).trim();
  await page.getByTestId("search-input").fill(title);
  const response = page.waitForResponse(
    (r) => new URL(r.url()).searchParams.get("q") === title,
  );
  await page.getByTestId("search-button").click();
  expect((await response).status()).toBe(200);
  await expect(page.getByTestId(titlesId)).toHaveText([title]);
});

test("an unmatched article search shows no article cards", async ({ page }) => {
  const query = "qa-no-match-26b81e11";
  await page.getByTestId("search-input").fill(query);
  const response = page.waitForResponse(
    (r) => new URL(r.url()).searchParams.get("q") === query,
  );
  await page.getByTestId("search-button").click();
  const result = await response;
  expect(result.status()).toBe(200);
  expect(await result.json()).toEqual([]);
  await expect(page.getByTestId(titlesId)).toHaveCount(0);
});

test("the blog navigation opens the comments view and requests its data", async ({
  page,
}) => {
  const response = page.waitForResponse(
    (r) => new URL(r.url()).pathname === "/api/comments",
  );
  await page.getByRole("link", { name: "Go to Comments" }).click();
  await expect(page).toHaveURL(/\/comments\.html$/);
  await expect(page).toHaveTitle(/Comments/);
  expect((await response).status()).toBe(200);
});
