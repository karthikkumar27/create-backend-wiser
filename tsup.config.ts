import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["bin/create-backend-wiser.ts"],
  format: ["esm"],
  target: "node18",
  outDir: "dist/bin",
  clean: true,
  splitting: false,
  sourcemap: true,
  dts: false,
  banner: {
    js: "#!/usr/bin/env node",
  },
});
