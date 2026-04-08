import { defineProject } from "vitest/config";

export default defineProject({
  define: {
    __API_BASE_URL__: JSON.stringify("http://localhost:4242/api/v1"),
  },
  test: {
    name: "unit",
    include: ["tests/unit/**/*.test.ts"],
  },
});
