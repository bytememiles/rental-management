import { join } from "node:path";

const PROJECT_ROOT = join(import.meta.dir, "..");
const DIST_DIR = join(PROJECT_ROOT, "dist");

// Build the client bundle
const buildResult = await Bun.build({
  entrypoints: [join(import.meta.dir, "client.tsx")],
  outdir: DIST_DIR,
  naming: "[name].[ext]",
  define: {
    __API_BASE_URL__: JSON.stringify(`${process.env.API_URL}/api/v1`),
  },
});

if (!buildResult.success) {
  console.error("Build failed:");
  for (const log of buildResult.logs) {
    console.error(log);
  }
  process.exit(1);
}

console.log("Client bundle built successfully.");

const indexHtml = Bun.file(join(PROJECT_ROOT, "index.html"));

const server = Bun.serve({
  port: Number(process.env.PORT),
  hostname: "0.0.0.0",
  async fetch(req) {
    const url = new URL(req.url);

    // Serve built files from dist/
    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      const filePath = join(DIST_DIR, url.pathname);
      const file = Bun.file(filePath);
      if (await file.exists()) {
        return new Response(file);
      }
    }

    // SPA fallback: serve index.html for all other routes
    return new Response(indexHtml);
  },
});

console.log(`Frontend server running at http://localhost:${server.port}`);
