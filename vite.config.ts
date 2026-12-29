import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  appType: "mpa",
  build: isSsrBuild ? { copyPublicDir: false } : {
    rolldownOptions: {
      input: ["index.html", "timeline/index.html", "art/index.html"]
        .map(path => resolve(import.meta.dirname, path)),
    },
  },
}));
