import { resolve } from "node:path"
import { defineConfig } from "vitest/config"

export default defineConfig({
  base: "/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        sobre: resolve(__dirname, "sobre.html"),
      },
    },
  },
  test: {
    environment: "happy-dom",
    include: ["tests/**/*.test.ts"],
  },
})
