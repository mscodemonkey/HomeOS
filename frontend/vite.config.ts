import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  define: {
    __HOMEOS_MOCK_MODE__: JSON.stringify(mode !== "integration"),
    "process.env.NODE_ENV": JSON.stringify(mode === "integration" ? "production" : "development"),
  },
  build: {
    outDir:
      mode === "integration"
        ? resolve(import.meta.dirname, "../custom_components/homeos/frontend/dist")
        : resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    lib: {
      entry: resolve(import.meta.dirname, "src/main.tsx"),
      formats: ["es"],
      fileName: () => "homeos-panel.js",
    },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
  },
}));
