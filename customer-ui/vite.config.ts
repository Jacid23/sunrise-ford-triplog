import { defineConfig } from "vite";
import { readFileSync } from "node:fs";

const license = readFileSync(
  new URL("./node_modules/react/LICENSE", import.meta.url),
  "utf8",
);

export default defineConfig({
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    lib: {
      entry: "src/main.tsx",
      formats: ["es"],
      fileName: () => "customers.js",
    },
    outDir: "../custom_components/sunrise_ford_triplog/frontend",
    emptyOutDir: false,
    minify: "esbuild",
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  plugins: [
    {
      name: "customer-panel-license",
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "customers-LICENSE.txt",
          source: "React, React DOM and Scheduler\n\n" + license,
        });
      },
    },
  ],
});
