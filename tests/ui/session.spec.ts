import { deleteAccount, expect, syntheticUser, test } from "../fixtures";

test("an empty registration form marks required inputs", async ({ page }) => {
  await page.goto("/register.html");
  await page.locator("#registerButton").click();
  await expect(
    page.getByText("This field is required", { exact: true }),
  ).toHaveCount(4);
});

test("registration displays an error for an invalid email", async ({
  page,
}) => {
  await page.goto("/register.html");
  await page.getByPlaceholder("Enter User Email").fill("invalid-email");
  await page.locator("#registerButton").click();
  await expect(
    page.getByText("Please provide a valid email address", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/register\.html$/);
});

test("the registration form creates a synthetic account", async ({
  page,
  request,
}) => {
  const data = syntheticUser();
  await page.goto("/register.html");
  await page.getByPlaceholder("Enter User First Name").fill(data.firstname);
  await page.getByPlaceholder("Enter User Last Name").fill(data.lastname);
  await page.getByPlaceholder("Enter User Email").fill(data.email);
  await page.getByPlaceholder("Enter Password").fill(data.password);
  const response = page.waitForResponse(
    (r) =>
      new URL(r.url()).pathname === "/api/users" &&
      r.request().method() === "POST",
  );
  await page.locator("#registerButton").click();
  const created = await response;
  expect(created.status()).toBe(201);
  const { id, email } = await created.json();
  expect(typeof id).toBe("number");
  try {
    expect(email).toBe(data.email);
  } finally {
    await deleteAccount(request, { ...data, id });
  }
});

test("invalid credentials leave the visitor on the login form", async ({
  page,
  account,
}) => {
  await page.goto("/login/");
  await page.getByPlaceholder("Enter User Email").fill(account.email);
  await page
    .getByPlaceholder("Enter Password")
    .fill("Deliberately-invalid-45!");
  await page.getByRole("button", { name: "LogIn" }).click();
  await expect(
    page.getByText("Invalid username or password", { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/login\//);
});

test("sign-in opens the account page and sign-out restores the guest menu", async ({
  page,
  account,
}) => {
  await page.goto("/login/");
  await page.getByPlaceholder("Enter User Email").fill(account.email);
  await page.getByPlaceholder("Enter Password").fill(account.password);
  await page.getByRole("button", { name: "LogIn" }).click();
  await expect(page).toHaveURL(/\/welcome$/);
  await expect(page.getByTestId("logoutButton")).toBeVisible();
  await page.getByTestId("logoutButton").click();
  await expect(page).toHaveURL(/\/login\//);
  await page.getByTestId("btn-dropdown").click();
  await expect(
    page.getByRole("link", { name: "Login", exact: true }),
  ).toBeVisible();
});
