import { defineConfig } from "vitest/config";

export default defineConfig({
  build: {
    outDir: "dist-web",
    emptyOutDir: true
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"]
  }
});
