import { defineProject } from "vitest/config";
import { SRC_ALIAS } from "./vite-aliases";

export default defineProject({
  resolve: {
    alias: SRC_ALIAS,
  },
  define: {
    __API_BASE_URL__: JSON.stringify("http://localhost:4242/api/v1"),
  },
  test: {
    name: "unit",
    include: ["tests/unit/**/*.test.ts"],
  },
});
