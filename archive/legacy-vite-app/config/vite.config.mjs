import { defineConfig } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

// Pages, JS, and CSS live in src/; this file lives in config/, so all
// paths below are resolved relative to the repo root, not the cwd.
export default defineConfig({
  root: path.resolve(projectRoot, "src"),
  envDir: projectRoot,
  build: {
    outDir: path.resolve(projectRoot, "dist"),
    emptyOutDir: true,
  },
});
