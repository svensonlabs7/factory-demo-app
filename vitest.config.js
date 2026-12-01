import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Keeps Vitest's default include glob (so a future test outside src/ isn't
    // silently skipped) and only excludes the unrelated bun:test files under
    // .claude/skills/, which Vitest can't resolve (they import "bun:test").
    exclude: [...configDefaults.exclude, ".claude/**"],
  },
});
