import { expect, test, authHeaders, syntheticUser } from "../fixtures";

test("article detail matches the ID and title from the collection", async ({
  request,
}) => {
  const list = await request.get("/api/articles");
  expect(list.status()).toBe(200);
  const [article] = await list.json();
  const detail = await request.get(`/api/articles/${article.id}`);
  expect(detail.status()).toBe(200);
  expect(await detail.json()).toMatchObject({
    id: article.id,
    title: article.title,
    body: expect.stringMatching(/\S/),
  });
});

test("a nonexistent article returns 404", async ({ request }) => {
  const response = await request.get("/api/articles/2147483647");
  expect(response.status()).toBe(404);
});

test("article HEAD returns a status without a response body", async ({
  request,
}) => {
  const exists = await request.head("/api/articles/1");
  expect(exists.status()).toBe(200);
  expect((await exists.body()).length).toBe(0);
  const missing = await request.head("/api/articles/2147483647");
  expect(missing.status()).toBe(404);
});

test("the article collection used by the UI filters by a matching title", async ({
  request,
}) => {
  const detail = await request.get("/api/articles/1");
  expect(detail.status()).toBe(200);
  const { id, title } = await detail.json();
  const response = await request.get("/api/articles", { params: { q: title } });
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual(
    expect.arrayContaining([expect.objectContaining({ id, title })]),
  );
});

test("the UI article collection returns an empty list for an unmatched query", async ({
  request,
}) => {
  const response = await request.get("/api/articles", {
    params: { q: "qa-no-match-c8225b4e8" },
  });
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual([]);
});

test("the article collection returns distinct ordered pages of the selected size", async ({
  request,
}) => {
  const idsFor = async (page: number) => {
    const response = await request.get("/api/articles", {
      params: { _limit: 3, _page: page, _sort: "id", _order: "asc" },
    });
    expect(response.status()).toBe(200);
    const articles: { id: number }[] = await response.json();
    expect(articles).toHaveLength(3);
    return articles.map(({ id }) => id);
  };
  const ids = [...(await idsFor(1)), ...(await idsFor(2))];
  expect(new Set(ids).size).toBe(6);
  expect(ids).toEqual([...ids].sort((a, b) => a - b));
});

test("public comment data includes an article ID and text", async ({
  request,
}) => {
  const response = await request.get("/api/comments");
  expect(response.status()).toBe(200);
  const [comment] = await response.json();
  expect(comment).toMatchObject({
    article_id: expect.any(Number),
    body: expect.stringMatching(/\S/),
  });
});

test("the API rejects a session check without credentials", async ({
  request,
}) => {
  const response = await request.get("/api/login");
  expect(response.status()).toBe(401);
  expect(await response.json()).toMatchObject({
    error: { message: expect.stringMatching(/token/i) },
  });
});

test("an incorrect password is rejected for a synthetic account", async ({
  request,
  account,
}) => {
  const response = await request.post("/api/login", {
    data: { email: account.email, password: "Deliberately-invalid-45!" },
  });
  expect(response.status()).toBe(401);
  expect(await response.json()).not.toHaveProperty("access_token");
});

test("a token obtained with valid credentials passes the session check", async ({
  request,
  account,
}) => {
  const headers = await authHeaders(request, account);
  const response = await request.get("/api/login", { headers });
  expect(response.status()).toBe(200);
});

test("registration rejects an invalid email address", async ({ request }) => {
  const response = await request.post("/api/users", {
    data: { ...syntheticUser(), email: "not-an-email" },
  });
  expect(response.status()).toBe(422);
  expect(await response.json()).toMatchObject({
    error: { message: expect.stringMatching(/email/i) },
  });
});

test("a comment without the required body is rejected", async ({
  request,
  account,
}) => {
  const headers = await authHeaders(request, account);
  const response = await request.post("/api/comments", {
    headers,
    data: { article_id: 1, date: "2026-01-01T10:00:00.000Z" },
  });
  expect(response.status()).toBe(422);
});

test("an authenticated user can create, read and remove their comment", async ({
  request,
  account,
}) => {
  const headers = await authHeaders(request, account);
  const data = {
    article_id: 1,
    body: "Synthetic QA comment lifecycle.",
    date: "2026-01-01T10:00:00.000Z",
  };
  const created = await request.post("/api/comments", { headers, data });
  expect(created.status()).toBe(201);
  const { id } = await created.json();
  expect(typeof id).toBe("number");
  try {
    const read = await request.get(`/api/comments/${id}`);
    expect(read.status()).toBe(200);
    expect(await read.json()).toMatchObject({
      id,
      ...data,
      user_id: account.id,
    });
  } finally {
    const removed = await request.delete(`/api/comments/${id}`, { headers });
    expect(removed.status()).toBe(200);
  }
  expect((await request.get(`/api/comments/${id}`)).status()).toBe(404);
});
