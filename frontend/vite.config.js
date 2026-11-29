import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const labFiles = ["signal-garden.html", "signal-garden-philosophy.md"];
export default defineConfig({
  plugins: [
    react(),
    {
      name: "keep-signal-garden",
      apply: "build",
      closeBundle() {
        for (const name of labFiles) copyFileSync(resolve("public", name), resolve("dist", name));
      },
    },
  ],
  publicDir: "output",
  build: { outDir: "dist" },
});
