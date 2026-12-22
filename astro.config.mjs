import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://saiten.cc",
  outDir: "./docs",
  build: {
    assets: "assets",
  },
  integrations: [react()],
});
