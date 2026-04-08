import { expect, test } from "./helpers/test";

test.describe("Homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads without browser runtime errors", async ({ page }) => {
    const pageErrors: string[] = [];

    page.on("pageerror", (error) => {
      pageErrors.push(error.message);
    });

    await page.goto("/");
    await page.waitForTimeout(100);

    expect(pageErrors).toEqual([]);
  });

  test("displays the challenge introduction", async ({ page }) => {
    await expect(
      page.getByRole("heading", {
        name: "The Challenge",
      }),
    ).toBeVisible();
    await expect(page.getByText("product engineering skills")).toBeVisible();
  });

  test("shows API connected badge when health check succeeds", async ({
    page,
  }) => {
    await expect(page.getByText("connected")).toBeVisible();
  });

  test("shows API offline badge when health check fails", async ({ page }) => {
    await page.route("**/api/v1/up", (route) =>
      route.fulfill({ status: 500, body: "error" }),
    );
    await page.goto("/");
    await expect(page.getByText("offline")).toBeVisible();
  });

  test("displays the footer", async ({ page }) => {
    await expect(
      page.getByText("Product Engineering Interview Challenge").last(),
    ).toBeVisible();
  });
});
