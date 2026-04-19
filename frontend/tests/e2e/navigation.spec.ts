import { authenticatedTest, expect, test } from "./helpers/test";

test.describe("Navigation (guest)", () => {
  test("footer shows Listings link for guests", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: "Listings" }),
    ).toBeVisible();
  });

  test("navigates to business page via footer link", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("link", { name: "About the Business" })
      .first()
      .click();
    await expect(page).toHaveURL("/business");
    await expect(
      page.getByRole("heading", { name: "The Business" }),
    ).toBeVisible();
  });

  test("direct access to /listings redirects to login", async ({ page }) => {
    await page.goto("/listings");
    await expect(page).toHaveURL("/login");
  });
});

authenticatedTest.describe("Navigation (authenticated)", () => {
  authenticatedTest("footer shows Listings link", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: "Listings" }),
    ).toBeVisible();
  });

  authenticatedTest(
    "navigates from homepage to listings via footer link",
    async ({ page }) => {
      await page.goto("/");
      await page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Listings" })
        .click();
      await expect(page).toHaveURL("/listings");
      await expect(
        page.getByRole("heading", { name: "Listings" }),
      ).toBeVisible();
    },
  );

  authenticatedTest(
    "direct URL access to /listings works",
    async ({ page }) => {
      await page.goto("/listings");
      await expect(
        page.getByRole("heading", { name: "Listings" }),
      ).toBeVisible();
    },
  );

  authenticatedTest(
    "navigates back to listings via title link",
    async ({ page }) => {
      await page.goto("/business");
      await page.getByRole("link", { name: "Interview Challenge" }).click();
      await expect(page).toHaveURL("/listings");
      await expect(
        page.getByRole("heading", { name: "Listings" }),
      ).toBeVisible();
    },
  );
});
