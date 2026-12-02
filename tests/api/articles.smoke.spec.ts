import { expect, test } from "@playwright/test";

test("the articles API serves a seeded JSON collection @smoke", async ({
  request,
}) => {
  const response = await request.get("/api/articles", { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");
  const articles = await response.json();
  expect(Array.isArray(articles)).toBe(true);
  expect(articles.length).toBeGreaterThan(0);
  expect(articles[0]).toMatchObject({ title: expect.stringMatching(/\S/) });
});
