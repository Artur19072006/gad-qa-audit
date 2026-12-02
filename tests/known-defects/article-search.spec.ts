import { expect, test } from "@playwright/test";

test("GAD-001: the documented article search route returns a matching article", async ({
  request,
}) => {
  const seed = await request.get("/api/articles/1", { maxRedirects: 0 });
  expect(seed.status()).toBe(200);
  const { id, title } = await seed.json();
  const result = await request.get("/api/articles/search", {
    params: { q: title, _limit: 3 },
    maxRedirects: 0,
  });
  const body = await result.text();
  await test.info().attach("Sanitized HTTP response", {
    body: JSON.stringify(
      {
        route: "/api/articles/search",
        status: result.status(),
        body: result.status() === 404 ? body : "[successful response omitted]",
      },
      null,
      2,
    ),
    contentType: "application/json",
  });
  expect(result.status()).toBe(200);
  expect(result.headers()["content-type"]).toContain("application/json");
  expect(JSON.parse(body)).toEqual(
    expect.arrayContaining([expect.objectContaining({ id, title })]),
  );
  expect(JSON.parse(body).length).toBeLessThanOrEqual(3);
});

test("GAD-001: the documented article search route returns an empty list for no match", async ({
  request,
}) => {
  const result = await request.get("/api/articles/search", {
    params: { q: "qa-no-match-26b81e11" },
    maxRedirects: 0,
  });
  expect(result.status()).toBe(200);
  expect(await result.json()).toEqual([]);
});
