import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Scopes discovery to the app's own tests. Vitest's default include glob
    // also matches unrelated bun:test files under .claude/skills/ and fails on them.
    include: ["src/**/*.test.js"],
  },
});
