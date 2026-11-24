import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    name: "dds-core",
    environment: "node",
    include: ["src/**/*.test.ts"],
    passWithNoTests: true,
  },
});
