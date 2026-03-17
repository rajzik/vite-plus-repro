import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: {
    options: {
      denyWarnings: true,
      reportUnusedDisableDirectives: "error",
      typeAware: true,
      typeCheck: true,
    },
    ignorePatterns: ["tests/fixtures/**/*"],
  },
});
