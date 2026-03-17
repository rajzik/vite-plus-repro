import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: {
    plugins: ["import"],
    rules: {
      "import/no-commonjs": "error",
    },
  },
});
