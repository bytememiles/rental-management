import { defineConfig } from "vite";
import { SRC_ALIAS } from "./vite-aliases";

export default defineConfig({
  resolve: {
    alias: SRC_ALIAS,
  },
  define: {
    __API_BASE_URL__: JSON.stringify("/api/v1"),
  },
  esbuild: {
    jsxImportSource: "react",
  },
  server: {
    allowedHosts: true,
    host: "0.0.0.0",
    port: Number(process.env.PORT) || 5173,
    proxy: {
      "/api/v1": {
        target: process.env.API_URL ?? "http://localhost:4242",
      },
    },
    strictPort: true,
    watch: {
      usePolling: true,
    },
  },
});
