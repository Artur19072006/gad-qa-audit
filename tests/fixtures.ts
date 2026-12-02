import { type APIRequestContext, test as base, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";

export function syntheticUser() {
  return {
    email: `qa-${randomUUID()}@example.test`,
    password: `Qa-${randomUUID()}!`,
    firstname: "Synthetic",
    lastname: "Tester",
    avatar: "qa-avatar.png",
  };
}

type Credentials = ReturnType<typeof syntheticUser>;
type Account = Credentials & { id: number };

export async function authHeaders(
  request: APIRequestContext,
  { email, password }: Credentials,
) {
  const response = await request.post("/api/login", {
    data: { email, password },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(200);
  const { access_token } = await response.json();
  expect(typeof access_token).toBe("string");
  expect(access_token.length).toBeGreaterThan(0);
  return { Authorization: `Bearer ${access_token}` };
}

export async function deleteAccount(
  request: APIRequestContext,
  account: Account,
) {
  const headers = await authHeaders(request, account);
  const response = await request.delete(`/api/users/${account.id}`, {
    headers,
    maxRedirects: 0,
  });
  expect(response.status()).toBe(200);
}

export const test = base.extend<{ account: Account }>({
  context: async ({ context, baseURL }, use) => {
    await context.route(/^https?:\/\//, async (route) => {
      if (new URL(route.request().url()).origin === baseURL) {
        await route.continue();
      } else {
        await route.abort();
      }
    });
    await use(context);
  },
  account: async ({ request }, use) => {
    const data = syntheticUser();
    const response = await request.post("/api/users", {
      data,
      maxRedirects: 0,
    });
    expect(response.status()).toBe(201);
    const { id } = await response.json();
    expect(typeof id).toBe("number");
    try {
      await use({ ...data, id });
    } finally {
      await deleteAccount(request, { ...data, id });
    }
  },
});

export { expect };
