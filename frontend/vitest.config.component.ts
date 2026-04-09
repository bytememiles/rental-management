import { playwright } from "@vitest/browser-playwright";
import { defineProject } from "vitest/config";
import { SRC_ALIAS } from "./vite-aliases";

export default defineProject({
  resolve: {
    alias: SRC_ALIAS,
  },
  test: {
    name: "component",
    include: ["tests/component/**/*.test.tsx"],
    testTimeout: 5000,
    expect: {
      poll: {
        timeout: 2000,
      },
    },
    browser: {
      enabled: true,
      provider: playwright({
        actionTimeout: 2000,
        connectOptions: {
          wsEndpoint:
            process.env.PLAYWRIGHT_WS_ENDPOINT || "ws://127.0.0.1:6677",
        },
      }),
      headless: true,
      instances: [{ browser: "chromium" }],
    },
  },
});
