import { authenticatedTest, expect } from "./helpers/test";

authenticatedTest.describe("Listings page", () => {
  authenticatedTest.beforeEach(async ({ page }) => {
    await page.goto("/listings");
  });

  authenticatedTest("displays the listings heading", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Listings" })).toBeVisible();
  });

  authenticatedTest("displays the filter controls", async ({ page }) => {
    await expect(page.getByRole("combobox").first()).toBeVisible();
    await expect(page.getByRole("combobox").nth(1)).toBeVisible();
  });

  authenticatedTest("shows the shared nav bar", async ({ page }) => {
    await expect(
      page.getByRole("link", { name: "Interview Challenge" }),
    ).toBeVisible();
  });
});
