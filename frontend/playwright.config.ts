import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 30000,
  expect: { timeout: 2000 },
  use: {
    baseURL: process.env.BASE_URL,
    actionTimeout: 2000,
    navigationTimeout: 2000,
    connectOptions: {
      wsEndpoint: process.env.PLAYWRIGHT_WS_ENDPOINT || "ws://127.0.0.1:6677",
    },
  },
});
