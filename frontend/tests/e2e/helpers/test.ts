import { test as base } from "@playwright/test";
import { healthOk } from "../fixtures/health";
import { listingsFixture } from "../fixtures/listings";
import { adminUser } from "../fixtures/session";

export const test = base.extend<{ mockHealth: undefined }>({
  mockHealth: [
    async ({ page }, use) => {
      await page.route("**/api/v1/up", (route) =>
        route.fulfill({ status: 200, json: healthOk }),
      );
      await use(undefined);
    },
    { auto: true },
  ],
});

export const authenticatedTest = base.extend<{
  mockHealth: undefined;
  mockListings: undefined;
  mockSession: undefined;
}>({
  mockHealth: [
    async ({ page }, use) => {
      await page.route("**/api/v1/up", (route) =>
        route.fulfill({ status: 200, json: healthOk }),
      );
      await use(undefined);
    },
    { auto: true },
  ],
  mockListings: [
    async ({ page }, use) => {
      await page.route("**/api/v1/listings", (route) =>
        route.fulfill({
          status: 200,
          json: {
            data: listingsFixture,
            pagy: { count: 12, page: 1, pages: 2 },
          },
        }),
      );
      await use(undefined);
    },
    { auto: true },
  ],
  mockSession: [
    async ({ page }, use) => {
      await page.route("**/api/v1/session", (route) =>
        route.fulfill({ status: 200, json: adminUser }),
      );
      await use(undefined);
    },
    { auto: true },
  ],
});

export { expect } from "@playwright/test";
