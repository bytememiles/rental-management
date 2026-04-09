import path from "node:path";
import { fileURLToPath } from "node:url";

/** Directory containing this file (the `frontend/` package root). */
const frontendRoot = path.dirname(fileURLToPath(import.meta.url));

/** Vite / Vitest `resolve.alias` entry: use imports like `@/components/Foo`. */
export const SRC_ALIAS = {
  "@": path.join(frontendRoot, "src"),
} as const;
